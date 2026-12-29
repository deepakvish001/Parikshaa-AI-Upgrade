`n` stalls are joined by `n - 1` paths as a tree; stall `1` is at the gate, and every `i >= 2` has a path to `parent[i]`, a smaller number. A machine on stall `i` earns `value[i]` rupees. **Choose the stalls so that no machine jams and the total earning is as large as possible. Among all such choices, use as few machines as possible.**

A machine **jams** if **two or more** of its neighbouring stalls (joined by a path) also have machines. One neighbouring machine is fine.

Write the function `placeMachines(n, parent, value)` (in Python and C: `place_machines`) that returns the largest total and the smallest number of machines that reaches it.
