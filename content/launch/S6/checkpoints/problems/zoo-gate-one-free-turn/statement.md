A zoo has `n` enclosures joined by `n - 1` paths, so there is exactly one route between any two of them. Every path is **one-way**: path `i` goes from `u` to `v`. It can be turned around for `w` rupees.

The zoo wants one enclosure to be the entrance. From the entrance, visitors must be able to reach **every** enclosure by following the paths. To get this, paths may be turned around. The zoo's own team will turn **one** path of your choice for free; every other turned path costs its `w`.

**Find the entrance with the smallest total cost, and that cost.** If several entrances have the same cost, take the smallest number.

Write the function `bestGate(n, paths)` (in Python and C: `best_gate`) that returns the entrance and the cost.
