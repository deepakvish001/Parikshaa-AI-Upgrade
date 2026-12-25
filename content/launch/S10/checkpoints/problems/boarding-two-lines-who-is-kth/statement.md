At the gate there are two lines. Line A has `p` passengers and line B has `q` passengers, numbered from `1` in each line, front first.

The agent lets them through in turns: first `a` passengers from line A, then `b` passengers from line B, then `a` from A again, and so on. If a line has fewer passengers left than its turn allows, all of them go. Once a line is empty, everyone left in the other line goes through in order.

You are asked `n` separate questions. **For each `k`, find who is the `k`-th passenger to pass the gate: the line, and the number in that line.**

Write the function `whoIsKth(p, q, a, b, k)` (in Python and C: `who_is_kth`) that answers one question.
