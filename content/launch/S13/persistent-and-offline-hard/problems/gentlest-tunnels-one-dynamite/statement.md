**Answer `q` questions `(c, k)`: what is the `k`-th number in the best route list of cave `c`?** There are `n` caves and `m` one-way tunnels. Tunnel `i` goes from `u[i]` to `v[i]`, `u[i] < v[i]`, with hardness `w[i]`. Several tunnels may join the same caves.

A route starts at cave `1`. **At most one** of its tunnels may be blasted, and then does not count. Its **list** is the hardness of all counted tunnels, sorted hardest first. Compare two lists at the first position where they differ:

- if both have a number, the smaller number is better;
- if one list has ended, the shorter list is better.

Each cave takes the best list over all routes and dynamite uses. If it has fewer than `k` numbers, answer `0`. If `c` cannot be reached, answer `-1`. Cave `1` has an empty list.

Write `kthHardest(n, tunnels, questions)` (in Python and C: `kth_hardest`) that returns the answers in order.
