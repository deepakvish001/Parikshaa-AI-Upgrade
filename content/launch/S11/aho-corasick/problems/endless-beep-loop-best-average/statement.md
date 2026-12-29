A signal uses the first `k` lowercase letters. You pick one non-empty **block** of letters, of any length, and it is repeated for ever.

There are `m` patterns. Every time `words[i]` appears in the signal, you get `score[i]` points (it may be negative). Occurrences may overlap and may cross from one copy of the block into the next. A pattern listed twice scores twice.

**Find the largest long-run average of points per letter over all blocks.** Give it as a fraction `p q` in lowest terms with `q > 0` (zero is `0 1`).

Write the function `bestAverage(k, words, score)` (in Python and C: `best_average`) that returns `p` and `q`.
