**In a friendship graph, find a circle of kids and a leader such that the circle's edge numbers, except the leader's two, sum to a multiple of `k`.** There are `n` kids and `m` friend pairs. Each pair has a number `w`.

- The circle has at least 3 different kids, up to `n`, and every two neighbours in it are friends.
- One kid of the circle is the **leader**. The two edges at the leader are not counted.
- The sum of the numbers on all other edges of the circle must be divisible by `k`.

It is promised that `m > k · (n - 1)`, so a circle always exists. Any valid one is right.

Write `circleWithLeader(n, k, edges)` (in Python and C: `circle_with_leader`) that returns the kids of the circle in order, starting with the leader.
