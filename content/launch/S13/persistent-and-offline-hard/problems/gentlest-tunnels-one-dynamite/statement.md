A mine has `n` caves, numbered `1` to `n`, and `m` one-way tunnels. Tunnel `i` leads from cave `u[i]` down to cave `v[i]`, where `u[i] < v[i]`, and has hardness `w[i]`. Several tunnels may join the same two caves.

A digging robot starts in cave `1` and goes down to a target cave. It carries **one stick of dynamite**. It may blast **at most one** tunnel of its route open. This tunnel then does not count. All other tunnels of the route count with their hardness.

The **list** of a route has the hardness of all its tunnels that count, sorted from the hardest to the softest. To compare two lists, look for the first position at which they differ:

- if both have a number there, the list with the smaller number is better;
- if one list has already ended there, this shorter list is better.

For each cave, the robot takes a route and a use of the dynamite that give the best list.

**Answer `q` questions `(c, k)`: what is the `k`-th number in the best list of cave `c`?** If the best list has fewer than `k` numbers, the answer is `0`. If cave `c` cannot be reached from cave `1`, the answer is `-1`. The best list of cave `1` is empty.

Write the function `kthHardest(n, tunnels, questions)` (in Python and C: `kth_hardest`) that returns the answers in order.
