A satellite has one dish that can point at three planets, numbered `0`, `1` and `2`. It works for `n` hours. In hour `i` it receives `g[i][p]` megabytes if it points at planet `p`.

Before the first hour the dish points at planet `0`. At the start of any hour it may turn to another planet. Turning between planets `p` and `q` uses `|p - q|` units of fuel, so `0` to `2` uses 2 units. The satellite has `k` units of fuel for the whole job and does not have to use all of it.

**Find the largest total number of megabytes it can receive.**

Write the function `mostData(k, g)` (in Python and C: `most_data`) that returns this total.
