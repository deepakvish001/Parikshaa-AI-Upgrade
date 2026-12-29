**Write the class `QueueDesk`** for a hospital that gives tokens to patients and calls them, department by department.

The interface `Board` is given. Its one method `show(department, token)` puts a called token on the wall. The program has its own board and hands it to your desk.

- `QueueDesk(board)` starts without departments.
- `addDepartment(name)`: true, or false when that name is already there.
- `arrive(department, patient)`: the patient starts to wait. Returns the token `department-number`. **Each department counts its own numbers** from `1`. The answer is `none` when the department is unknown or the patient is already waiting in any department.
- `emergency(patient)`: makes a waiting patient an emergency; the token stays the same. False when the patient is not waiting or already is an emergency.
- `move(patient, department)`: the patient leaves the old queue and gets the next token of the other department. An emergency stays an emergency. `none` when the patient is not waiting, the department is unknown, or the patient already waits there.
- `leave(patient)`: the patient goes home. False when not waiting.
- `callNext(department)`: takes the first patient out of the queue, shows the token on the board **once** and returns it. When nobody waits or the department is unknown, nothing is shown and the answer is `none`.
- `waiting(department)`: a list of the tokens in the order in which they will be called. Empty for an unknown department. The program empties the list after reading it.

Emergencies are called before all others. Among emergencies, the one who **became an emergency in this department first** goes first; one who moves in counts from the move. The others go by the order of coming into the department.

A refused call changes nothing and uses up no number. A patient who was called or went home may arrive again and gets a new token.

In Python the methods are `add_department` and `call_next`; the others keep their names.
