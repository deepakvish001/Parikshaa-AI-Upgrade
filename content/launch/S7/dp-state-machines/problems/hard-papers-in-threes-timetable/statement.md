A school plans an exam timetable of `n` days. Each day gets exactly one of three marks: **H** (a hard paper), **E** (an easy paper) or **F** (a free day).

The school has two rules:
- two hard papers are **never on days next to each other**, and
- the total number of hard days is a **multiple of 3** (0, 3, 6, ...).

**Count the different timetables that follow both rules.** Two timetables differ if some day has a different mark. The count can be huge, so print it modulo `1000000007`.

Write the function `countTimetables(n)` (in Python and C: `count_timetables`) that returns it.
