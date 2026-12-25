A mela has `n` stalls joined by `n - 1` paths, so that there is exactly one way between any two stalls. Stall `1` is at the gate. For every `i >= 2`, stall `i` has a path to stall `parent[i]`, which has a smaller number.

You may put a card machine on any set of stalls. A machine on stall `i` earns `value[i]` rupees. Two stalls joined by a path are neighbours. A machine **jams** if **two or more** of its neighbouring stalls also have machines. One neighbouring machine is fine.

**Choose the stalls so that no machine jams and the total earning is as large as possible. Among all such choices, use as few machines as possible.**

Write the function `placeMachines(n, parent, value)` (in Python and C: `place_machines`) that returns the largest total and the smallest number of machines that reaches it.
