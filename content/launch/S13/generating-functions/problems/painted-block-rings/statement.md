A lab builds models from plastic blocks. A block of length `l` covers `l` places in a row, and blocks of length `l` come in some number of **kinds**. The list of kinds is lost. Only a record of chains is left: `T_i` is the number of different **chains** of length `i`, modulo `998244353`. A chain is a row of blocks with total length `i`; two chains are different if their rows of kinds are different. Every kind may be used any number of times.

Now the lab wants **painted rings**. A ring of length `i` has places numbered `1` to `i` clockwise, and place `1` comes after place `i`.

- Blocks cover every place exactly once. A block may run over from place `i` to place `1`. Blocks cannot be flipped.
- Every block gets one of `k` paints. Two blocks that touch must have different paints.
- In a ring made of only one block, the block touches itself, so such a ring is not allowed. In a ring of two blocks, the two blocks touch.

Two rings are different if some place is covered by another kind, or has another paint, or if a block starts at another place. Rotated rings are counted separately.

**For every length `i` from `1` to `n`, find the number of painted rings, modulo `998244353`.** The record always decides the answer.

Write the function `countRings(n, k, chains)` (in Python and C: `count_rings`) that returns these `n` numbers; `chains[i]` is `T_i`, and `chains[0]` is `1` for the empty chain.
