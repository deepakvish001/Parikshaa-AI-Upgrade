**Pack all the barfi into exactly `n` boxes of exactly `W` grams each, with at most 2 kinds in each box.** A packing always exists, and any valid one is accepted.

- There are `n` kinds of barfi. Kind `i` weighs `w[i]` grams.
- All the barfi is used: `w[1] + ... + w[n] = n · W`.
- Barfi can be cut anywhere, in whole grams.
- A kind may be spread over many boxes.

Write the function `packBoxes(n, W, w)` (in Python and C: `pack_boxes`) that returns one triple `(p, x, q)` for each box: `x` grams of kind `p` and the other `W − x` grams of kind `q`.
