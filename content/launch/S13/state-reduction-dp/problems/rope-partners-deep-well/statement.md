A team of `n` explorers studies a deep well, and `n` is even. Every day each explorer goes down once: explorer `i` has to reach depth `depth[i]`, the same depth every day. They always go in pairs, and each explorer is in exactly one pair. The two of a pair share one new rope, which must reach the deeper of their two depths. So the rope of explorers `i` and `j` costs `max(depth[i], depth[j])`.

Sometimes two explorers quarrel. As long as the quarrel lasts, these two refuse to share a rope. At the start nobody quarrels. Then `q` changes happen, one each morning. A change names two explorers `x` and `y`. If they are quarrelling at that time, they make peace. If not, they begin to quarrel. **At every moment each explorer is in at most one quarrel.**

After each change the pairs for that day are chosen freshly. **For every change, find the smallest total cost of the ropes after it.** If no allowed pairing exists, the answer for that day is `-1`.

Write the function `ropeBills(n, depth, changes)` (in Python and C: `rope_bills`) that gives the `q` answers in order.
