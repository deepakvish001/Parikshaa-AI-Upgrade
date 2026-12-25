A main road in Nagpur has `n` junctions, numbered `1` to `n`. Junction `i` has a **jam score** `s_i`. A score may be negative. Every junction also has a **record board**. It shows the largest score the junction has had since its board was last wiped. At the start, every board shows the junction's first score.

The first scores follow a **pattern** of length `k`: the input gives only `s_1` to `s_k`, and for `i > k`, `s_i = s_{i-k}`. The code around your function already builds the full list.

Then `q` events happen, one after another:

- `1 l r v`: the score of every junction from `l` to `r` changes by `v` (`v` may be negative). A board changes only if the new score is larger than what it shows.
- `2 l r`: the boards from `l` to `r` are wiped. Each of them now shows the present score of its junction, even if that is smaller than before.
- `3 l r`: the control room asks for the largest number shown on the boards from `l` to `r`.

**Answer every event of type 3.**

Write the function `jamRecords(n, score, events)` (in Python and C: `jam_records`) that returns the answers in order.
