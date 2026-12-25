An officer at the passport counter checks a visa rule. Days are numbered `1, 2, 3, ...`. The rule is: **take any day, look at the last `w` days (that day included), and the visitor may have been in the country on at most `l` of them.**

A visitor has `n` past visits. Visit `i` covered every day from `a_i` to `b_i`, both included. The visits are listed in order and never overlap.

The visitor asks `q` separate questions: "If I come back on day `s`, how many days in a row may I stay?" Every day of that stay, from day `s` onwards, must obey the rule. The day `s` is after the last past visit. The questions do not affect each other.

**For each question, print the longest allowed stay. Print 0 if the visitor may not even spend day `s` in the country.**

Write the function `longestStays(first, last, w, l, starts)` (in Python and C: `longest_stays`).
