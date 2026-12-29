For each question, find the number of the `k`-th tall enough pole starting from pole `s`.

`n` poles stand in a row, numbered `1` to `n`, and pole `i` has height `h_i`. Only poles of height **at least** `w` count.

There are `q` questions. In each you start at pole `s` and walk towards pole `n`. Pole `s` itself counts if it is tall enough.

**For each question `s, w, k`, return the number of the k-th pole counted, or `-1` if there are fewer than `k`.**

Write the function `findPoles(height, starts, needs, ks)` (in Python and C: `find_poles`) that returns one answer for each question.
