A ham radio club sends an endless signal made of `k` kinds of beeps, written as the first `k` lowercase letters. The club picks one non-empty **block** of letters, of any length, and repeats it for ever.

The listeners have `m` favourite or hated patterns. Every time `words[i]` appears in the signal, the club gets `score[i]` points (a negative score is a complaint). Occurrences may overlap and may cross from one copy of the block into the next. A pattern listed twice scores twice.

**Find the largest long-run average of points per letter over all blocks.** Give it as a fraction `p q` in lowest terms with `q > 0` (zero is `0 1`).

Write the function `bestAverage(k, words, score)` (in Python and C: `best_average`) that returns `p` and `q`.
