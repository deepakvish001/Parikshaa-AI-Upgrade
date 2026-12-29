**For every step of type `3`, find how many boards a driver sees from part `l` to `r`.** A road has `n` parts, part `i` with speed limit `s_i`.

It has `k` sections of `g` parts each, so `n = k · g`; at first one section has the same limit everywhere, and the surrounding code builds the list.

A board stands at the start of part `l`, and then only where a part's limit differs from the part before. `60 60 80 60` needs 3 boards.

There are `q` steps:

- `1 l r x`: every limit above `x` in `l` to `r` drops to `x`.
- `2 l r v`: every limit in `l` to `r` goes up by `v`.
- `3 l r`: the question, with the limits as they are now.

Write `speedBoards(n, limit, steps)` (in Python and C: `speed_boards`) that returns the answers in order.
