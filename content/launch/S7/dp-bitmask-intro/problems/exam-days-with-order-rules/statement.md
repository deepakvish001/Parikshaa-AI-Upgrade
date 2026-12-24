Nisha is making an exam timetable for `n` papers over `n` days, one paper each day. A student survey gives a comfort score `score[p][d]` for holding paper `p` on day `d`. There are also `m` rules of the form "paper `a` must be held on an earlier day than paper `b`".

**Find the largest total comfort score of a timetable that obeys every rule.** If no timetable can obey all the rules, the answer is `-1`.

Write the function `bestTimetable(n, score, before)` (in Python and C: `best_timetable`). Bit `a` of `before[b]` is on if paper `a` must come earlier than paper `b`.
