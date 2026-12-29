Count the exam timetables of `n` days with no two hard papers side by side and a hard-day count that divides by 3.

Each day gets exactly one mark: **H** (hard paper), **E** (easy paper) or **F** (free day).

- Two hard papers are **never on days next to each other**.
- The total number of hard days is a **multiple of 3** (0, 3, 6, ...).

Two timetables differ if some day has a different mark.

**Return the number of timetables that follow both rules, modulo `1000000007`.**

Write the function `countTimetables(n)` (in Python and C: `count_timetables`) that returns it.
