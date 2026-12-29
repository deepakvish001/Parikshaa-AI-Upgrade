Travel from station `1` to station `n` with the largest total score.

- `n` stations are in a row. Station `i` is at height `h[i]`.
- From station `i` you may ride to a later station `j` if `j − i ≤ k`.
- The ride gives `|h[j] − h[i]|`, whether it goes up or down. On getting off at `j` you pay its fee `f[j]`.
- So one ride adds `|h[j] − h[i]| − f[j]`.

**Find the largest total score.** It can be negative.

Write the function `scenicScore(n, k, h, f)` (in Python and C: `scenic_score`).
