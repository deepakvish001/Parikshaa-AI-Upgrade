**For each of `q` questions, find the first second at which both jugs are with the same student, and who that student is.** If it never happens, print `-1`.

- There are `n` students, numbered `1` to `n`. Whatever jug student `i` gets, they pass it to student `nxt_i` (it can be themselves).
- In each question, a water jug starts with student `a` and a buttermilk jug with student `b`.
- Every second, **both jugs are passed at the same time**, each by the student who holds it.
- Second `0` counts, so if `a = b` the answer is second `0`. Each question starts fresh.

Write `firstMeeting(nxt, questions)` (in Python and C: `first_meeting`) that returns one answer per question.
