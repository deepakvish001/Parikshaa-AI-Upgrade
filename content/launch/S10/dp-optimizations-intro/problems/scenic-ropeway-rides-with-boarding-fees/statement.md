A ropeway has `n` stations in a row up a valley. Station `i` is at height `h[i]`. You start at station `1` and must end at station `n`.

From station `i` you may ride to a later station `j` if `j − i ≤ k`. The ride gives you thrill equal to `|h[j] − h[i]|`, because both going up and going down are fun. When you get off at station `j` you pay its fee `f[j]`. So one ride adds `|h[j] − h[i]| − f[j]` to your score.

**Find the largest total score of a trip from station `1` to station `n`.** The score can be negative.

Write the function `scenicScore(n, k, h, f)` (in Python and C: `scenic_score`).
