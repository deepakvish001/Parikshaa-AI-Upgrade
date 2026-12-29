**Find the entrance with the smallest total cost, and that cost.**

- A zoo has `n` enclosures joined by `n - 1` paths, so there is exactly one route between any two.
- Every path is **one-way**: path `i` goes from `u` to `v`. It can be turned around for `w` rupees.
- From the entrance, visitors must be able to reach **every** enclosure by following the paths, so some paths may need turning.
- **One** turned path of your choice is free. Every other turned path costs its `w`.
- If several entrances have the same cost, take the smallest number.

Write `bestGate(n, paths)` (in Python and C: `best_gate`) that returns the entrance and the cost.
