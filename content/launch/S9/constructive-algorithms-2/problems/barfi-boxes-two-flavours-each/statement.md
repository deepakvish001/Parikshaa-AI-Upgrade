A halwai has made `n` kinds of barfi for Holi. Kind `i` weighs `w[i]` grams. He packs **exactly `n` boxes of exactly `W` grams each**, and all the barfi is used: `w[1] + ... + w[n] = n · W`. Barfi can be cut anywhere, in whole grams.

A customer does not like a crowded box. **Each box may hold at most 2 kinds.** A kind may be spread over many boxes.

**Give a packing of all `n` boxes.** One always exists, and any valid one is accepted.

Write the function `packBoxes(n, W, w)` (in Python and C: `pack_boxes`) that returns one triple `(p, x, q)` for each box: `x` grams of kind `p` and the other `W − x` grams of kind `q`.
