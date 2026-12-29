`n` porters walk on a footbridge `L` metres long. The **west end** (point `0`) is shut by a wall and the **east end** (point `L`) is open. Answer `q` questions: **who is the `k`-th porter to step off, and at which second?**

- Porter `i` starts `pos[i]` metres from the wall and walks east (`E`) or west (`W`), at exactly 1 metre per second.
- Two porters who meet cannot pass each other. Both turn back at once.
- A porter who reaches the wall turns back at once.
- A porter who reaches the east end steps off and is gone.
- Turning takes no time. Two porters can meet between two whole seconds.

Write the function `leaveOrder(L, pos, dir, ks)` (in Python and C: `leave_order`) that answers every question with the porter's number (`1` to `n`, in input order) and the second.
