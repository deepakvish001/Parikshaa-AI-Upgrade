A school prints a log when its classrooms open. **Write the class `Classroom`** so that the lines below appear at the right moments.

- When the class is used for the **first** time (the first object, or the first call of `notice`), and only then: `gate opens`.
- For every new object, first `room K: desks set`, where `K` is `1` for the first object, `2` for the second, and so on. Then, from its constructor:
  - `Classroom()` prints `room K: waiting for teacher`;
  - `Classroom(String teacher)` prints `room K: NAME takes charge`, with the teacher's name.
- `static void notice()` prints `notice: N rooms open`, where `N` is the number of objects made so far.
- `PERIODS` is a constant equal to `8`. **Reading it must not open the gate**: declare it `static final int PERIODS = 8;`.

The program around the class is written for you. It runs `q` commands: `open` makes `new Classroom()`, `teach NAME` makes `new Classroom(NAME)`, `notice` calls `Classroom.notice()`, and `periods` prints `periods ` followed by `Classroom.PERIODS`.
