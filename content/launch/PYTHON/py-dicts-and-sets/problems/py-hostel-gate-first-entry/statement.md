Record only the **first** time each student came in at the hostel gate.

**Write the function `note_entry(log, name, time)`.** `log` is a dictionary from name to first time. If `name` is not in `log` yet, store `time` for it. If it is there, leave the old time alone. In both cases return the time that `log` now holds for `name`.

The program calls your function for every swipe in order and prints what you return. At the end it prints the whole `log`, one student a line, in the order the dictionary keeps them: the student who came first is printed first.
