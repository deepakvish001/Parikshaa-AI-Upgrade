There are `n` poles in a row, numbered `1` to `n`. Pole `i` has height `h_i`. A new cable can rest only on a pole whose height is **at least** `w`.

A lineman asks `q` questions. In each one he starts at pole `s`, walks towards pole `n`, and counts only the poles of height at least `w`. Pole `s` itself is counted if it is tall enough.

**For each question `s, w, k`, find the number of the k-th pole he counts. If there are fewer than `k` such poles, the answer is `-1`.**

Write the function `findPoles(height, starts, needs, ks)` (in Python and C: `find_poles`) that returns one answer for each question.
