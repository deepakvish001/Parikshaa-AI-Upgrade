A magician visits a puzzle club with `n` kids. There are `m` pairs of friends. When two friends hold hands, a small box between them shows the pair's number `w`, which never changes.

For his trick he needs a circle:

- At least 3 different kids stand in a circle, and every two neighbours in the circle are friends and hold hands.
- One kid of the circle is the **leader**. The leader's two boxes are switched off.
- The sum of the numbers on all the other boxes of the circle must be divisible by `k`.

The club is very friendly: it is promised that `m > k · (n - 1)`. In every such club the trick is possible.

**Find any such circle and its leader.** It may have any size from 3 to `n`.

Write the function `circleWithLeader(n, k, edges)` (in Python and C: `circle_with_leader`) that returns the kids of the circle in order, starting with the leader.
