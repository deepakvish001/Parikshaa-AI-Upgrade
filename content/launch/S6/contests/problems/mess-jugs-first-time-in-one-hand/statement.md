In the hostel mess there are `n` students, numbered `1` to `n`. Each student has a fixed habit: whatever jug they get, they pass it to one particular student `nxt_i` (it can be themselves).

You get `q` questions. In each, a water jug starts with student `a` and a buttermilk jug starts with student `b`. Every second, **both jugs are passed at the same time**, each by the student who holds it.

**For each question, find the first second at which both jugs are with the same student, and who that student is.** Second `0` counts, so if `a = b` the answer is second `0`. If it never happens, print `-1`. Each question starts fresh.

Write the function `firstMeeting(nxt, questions)` (in Python and C: `first_meeting`) that returns one answer per question.
