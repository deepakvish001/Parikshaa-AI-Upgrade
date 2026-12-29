For each question, find the longest stay starting on day `s` that keeps the visa rule.

- Days are `1, 2, 3, ...`. **In any window of the last `w` days (that day included), the visitor may be in the country on at most `l`.**
- There are `n` past visits. Visit `i` covers every day from `a_i` to `b_i`, both included. They are in order and never overlap.
- There are `q` separate questions: "If I come back on day `s`, how many days in a row may I stay?" Day `s` is after the last visit. Every day of the stay must obey the rule.

**Print the longest allowed stay, or 0 if even day `s` is not allowed.**

Write the function `longestStays(first, last, w, l, starts)` (in Python and C: `longest_stays`).
