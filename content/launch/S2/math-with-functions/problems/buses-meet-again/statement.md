At 6:00, two buses leave the depot at the same moment. One leaves again every `a` minutes and the other every `b` minutes. **After how many minutes do they next leave together?** That is the smallest number that both `a` and `b` divide: the **least common multiple** (lcm) of `a` and `b`.

You get `t` pairs of routes. For each pair, print the lcm.

Write two functions: `gcdOf(a, b)` with Euclid's rule, and `lcmOf(a, b)` that returns `a / gcdOf(a, b) * b`. The answer can be close to 10^18, so use a 64-bit integer.
