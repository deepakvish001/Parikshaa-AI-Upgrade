**For every length `i` from `1` to `n`, find the number of painted rings, modulo `998244353`.**

A block of length `l` covers `l` places in a row, and blocks of each length come in some number of **kinds**. The kinds are not given. You only get `T_i`: the number of different **chains** of length `i`, modulo `998244353`. A chain is a row of blocks of total length `i`; chains are different if their rows of kinds differ. Kinds may be reused.

A ring of length `i` has places `1` to `i` clockwise, with `1` after `i`.

- Blocks cover every place exactly once. A block may run from place `i` into place `1`. Blocks cannot be flipped.
- Every block gets one of `k` paints. Touching blocks must differ.
- A one-block ring is not allowed, as the block touches itself. In a two-block ring, the two blocks touch.

Rings differ if some place has another kind or paint, or a block starts elsewhere. Rotations count separately. The counts `T_i` always decide the answer.

Write `countRings(n, k, chains)` (in Python and C: `count_rings`) that returns these `n` numbers; `chains[i]` is `T_i`, and `chains[0]` is `1` (empty chain).
