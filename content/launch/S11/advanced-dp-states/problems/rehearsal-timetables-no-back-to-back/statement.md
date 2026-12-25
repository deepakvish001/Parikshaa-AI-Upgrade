A drama troupe has `n` actors and `m` rehearsal evenings. Evening `j` needs exactly `size[j]` different actors. Actor `i` must come to exactly `need[i]` evenings in all. To rest their voices, **no actor may come on two evenings in a row**.

A **timetable** says which actors come on every evening. Two timetables are different if some evening has a different set of actors.

**Count the timetables that follow all the rules**, modulo `998244353`.

Write the function `countTimetables(n, m, need, size)` (in Python and C: `count_timetables`).
