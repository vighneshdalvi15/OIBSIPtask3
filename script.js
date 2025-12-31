function now() {
    return new Date().toLocaleString();
}

function addTask() {
    const titleInput = document.getElementById("taskTitle");
    const descInput = document.getElementById("taskDesc");

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if (!title) return;

    const li = document.createElement("li");
    li.innerHTML = `
        <div class="task-text">${title}</div>
        ${desc ? `<div class="task-desc">${desc}</div>` : ""}
        <div class="time">Added: ${now()}</div>
        <div class="actions">
            <button class="complete" onclick="completeTask(this)">✔</button>
            <button class="edit" onclick="editTask(this)">✏</button>
            <button class="delete" onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    document.getElementById("pendingTasks").appendChild(li);

    titleInput.value = "";
    descInput.value = "";
}

function completeTask(btn) {
    const li = btn.closest("li");
    li.classList.add("completed");

    const done = document.createElement("div");
    done.className = "time";
    done.innerText = "Completed: " + now();
    li.appendChild(done);

    btn.remove();
    document.getElementById("completedTasks").appendChild(li);
}

function editTask(btn) {
    const title = btn.closest("li").querySelector(".task-text");
    const desc = btn.closest("li").querySelector(".task-desc");

    const newTitle = prompt("Edit task title:", title.innerText);
    if (newTitle && newTitle.trim() !== "") {
        title.innerText = newTitle;
    }

    if (desc) {
        const newDesc = prompt("Edit description:", desc.innerText);
        if (newDesc !== null) desc.innerText = newDesc;
    }
}

function deleteTask(btn) {
    btn.closest("li").remove();
}
