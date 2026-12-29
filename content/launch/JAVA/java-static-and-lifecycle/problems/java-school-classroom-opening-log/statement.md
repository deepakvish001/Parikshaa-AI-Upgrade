Write the class `Classroom` so that these lines print at the right moments.

- Only when the class is used for the **first** time (first object, or first call of `notice`): `gate opens`.
- For every new object, first `room K: desks set` (`K` is `1` for the first object, `2` for the second). Then from its constructor:
  - `Classroom()` prints `room K: waiting for teacher`;
  - `Classroom(String teacher)` prints `room K: NAME takes charge`, with the teacher's name.
- `static void notice()` prints `notice: N rooms open`, `N` being the objects made so far.
- `PERIODS` is a constant `8`. **Reading it must not open the gate**: declare `static final int PERIODS = 8;`.

The program runs `q` commands: `open` makes `new Classroom()`, `teach NAME` makes `new Classroom(NAME)`, `notice` calls `Classroom.notice()`, `periods` prints `periods ` and `Classroom.PERIODS`.
