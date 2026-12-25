A narrow footbridge at a railway yard is `L` metres long. Its **west end** (point `0`) is shut by a wall. Its **east end** (point `L`) is open.

`n` porters stand on it. Porter `i` stands `pos[i]` metres from the wall and starts to walk east (`E`) or west (`W`). Every porter walks exactly 1 metre per second.

- When two porters meet, they cannot pass each other. Both turn back at once.
- A porter who reaches the wall turns back at once.
- A porter who reaches the east end steps off and is gone.

Turning takes no time. Two porters can meet between two whole seconds.

The supervisor asks `q` questions. Each gives a number `k`. **Who is the `k`-th porter to step off, and at which second?**

Write the function `leaveOrder(L, pos, dir, ks)` (in Python and C: `leave_order`) that answers every question with the porter's number (`1` to `n`, in input order) and the second.
