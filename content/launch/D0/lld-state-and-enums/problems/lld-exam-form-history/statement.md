**Write the class `ExamForm`**: a form that goes from draft to locked, lets only the right person move it, and remembers every move.

Given are the enum `State` (`DRAFT`, `SUBMITTED`, `CORRECTED`, `LOCKED`), the enum `Result` (`OK`, `WRONG_STATE`, `WRONG_PERSON`, `NO_CENTRE`) and the class `Move(who, before, after)`: who moved the form, and its states before and after.

`ExamForm(student)` starts in `DRAFT` with no exam centre. These methods return a `Result`:

- `setCentre(who, centre)`: in `DRAFT`, by the student. Writes or changes the centre. This is no move.
- `submit(who)`: from `DRAFT` to `SUBMITTED`, by the student. Without a centre: `NO_CENTRE`.
- `correct(who, centre)`: from `SUBMITTED` to `CORRECTED`, by the student. It changes the centre.
- `lock(who)`: from `SUBMITTED` or `CORRECTED` to `LOCKED`, by anybody except the student.
- `unlock(who)`: from `LOCKED`, **only by the person who locked it last**. The form goes back to the state it had before that lock.

**Checks come in this order**: the state, then the person, then the centre. The first that fails is the answer, and then nothing changes and nothing is remembered.

- `state()` returns the state, `centre()` the centre or an empty text.
- `history()` returns a new list of all moves so far, oldest first; `unlock` is a move too. The program empties the list it gets, and the form must not notice.

In Python the method is `set_centre`.
