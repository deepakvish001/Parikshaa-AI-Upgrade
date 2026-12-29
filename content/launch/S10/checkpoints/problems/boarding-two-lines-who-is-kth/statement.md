For each `k`, find who passes the gate `k`-th.

- Line A has `p` passengers and line B has `q`, numbered from `1`, front first.
- In turns: `a` from line A, then `b` from line B, then `a` from A, and so on.
- If a line has fewer left than its turn allows, all of them go. Once a line is empty, the rest of the other line goes in order.

There are `n` separate questions. **For each `k`, give the line and the number in that line.**

Write the function `whoIsKth(p, q, a, b, k)` (in Python and C: `who_is_kth`) that answers one question.
