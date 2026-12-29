**For every type `3` event, print the largest number shown on the boards from `l` to `r`.** `n` junctions each have a **jam score** `s_i` (may be negative) and a **record board** showing the largest score since it was last wiped. At first it shows the first score.

The first scores repeat with length `k`: only `s_1` to `s_k` are given, and `s_i = s_{i-k}` for `i > k`; the surrounding code builds the list.

There are `q` events:

- `1 l r v`: scores `l` to `r` change by `v` (may be negative). A board changes only if the new score is larger than it shows.
- `2 l r`: boards `l` to `r` are wiped: each now shows the present score, even if smaller.
- `3 l r`: the question.

Write `jamRecords(n, score, events)` (in Python and C: `jam_records`) that returns the answers in order.
