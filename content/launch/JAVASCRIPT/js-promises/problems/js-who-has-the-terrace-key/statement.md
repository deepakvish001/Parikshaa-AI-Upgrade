The key of the hostel terrace is missing. There are `n` students with rolls `1` to `n`. A student who is asked either has the key, or names the student they gave it to.

**Write the function `findKey(ask, start)`.** `ask(roll)` returns a **promise**: it fulfils with `0` when that student has the key, and otherwise with the roll they name.

Ask `start` first, then the named student, and so on. **Never ask a student twice**: if the named roll was asked before, stop there. Return a promise that fulfils with the roll of the key holder, or with `-1` when you had to stop.
