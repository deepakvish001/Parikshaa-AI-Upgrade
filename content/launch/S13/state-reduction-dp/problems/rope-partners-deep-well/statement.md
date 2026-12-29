**After each of `q` changes, find the smallest total rope cost, or `-1` if no allowed pairing exists.** `n` explorers (`n` even) have depths `depth[i]`. Each is in exactly one pair; the rope of `i` and `j` costs `max(depth[i], depth[j])`.

At the start nobody quarrels. A change names `x` and `y`: if they are quarrelling they make peace, else they start to quarrel. Quarrelling explorers cannot pair. **At every moment each explorer is in at most one quarrel.**

Pairs are chosen freshly after each change.

Write `ropeBills(n, depth, changes)` (in Python and C: `rope_bills`) that gives the `q` answers in order.
