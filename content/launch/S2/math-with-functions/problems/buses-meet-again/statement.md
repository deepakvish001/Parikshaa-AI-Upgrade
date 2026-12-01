Every morning at 6:00, two city buses leave the depot at the same moment. The **Green Line** leaves again every `a` minutes, and the **Blue Line** every `b` minutes.

The depot manager, Mrs. Kulkarni, wants to plan the next big check, when both drivers are at the depot together. **After how many minutes do the two buses next leave together?**

That time is the smallest number that both `a` and `b` divide: the **least common multiple** (lcm) of `a` and `b`.

You get `t` pairs of routes. For each pair, print the lcm.

Write two functions: `gcdOf(a, b)` with Euclid's rule, and `lcmOf(a, b)` that returns `a / gcdOf(a, b) * b`. The answer can be close to 10^18, so use a 64-bit integer.
