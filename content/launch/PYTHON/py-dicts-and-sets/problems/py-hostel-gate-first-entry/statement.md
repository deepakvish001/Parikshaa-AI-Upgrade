At the hostel gate every swipe of an ID card gives a name and a time. The warden wants only the **first** time each student came in. She keeps a dictionary `log` from name to that first time.

**Write the function `note_entry(log, name, time)`.** If `name` is not in `log` yet, store `time` for it. If it is there, leave the old time alone. In both cases return the time that `log` now holds for `name`.

The program around the function is written for you. It calls your function for every swipe in order and prints what you return. At the end it prints the whole `log`, one student a line, in the order the dictionary keeps them: the student who came first is printed first.
