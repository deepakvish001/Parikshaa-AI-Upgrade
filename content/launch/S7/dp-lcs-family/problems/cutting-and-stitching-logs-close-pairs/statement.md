A tailoring workshop keeps two logs of the day. The cutting log `a` and the stitching log `b` have `n` entries each, one letter for each garment type. The supervisor pairs entries of the two logs:

- both entries of a pair have the same letter;
- each entry is used in at most one pair;
- pairs do not cross: a later entry of `a` pairs with a later entry of `b`;
- entry `i` of `a` may pair with entry `j` of `b` only if `|i - j| ≤ d`, because a garment cannot wait long.

**Find the largest number of pairs.**

Write the function `closePairs(a, b, d)` (in Python and C: `close_pairs`).
