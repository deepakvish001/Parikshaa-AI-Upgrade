There are `n` costumes and `m` rules `a b`: costume `a` can be restitched into costume `b`. **Find the largest group of costumes in which none can be turned into another one of them.** Print its size and its costumes in increasing order.

- Turning means by one rule or by a chain of several rules. A chain may pass through costumes that are not in the group.
- A rule works only in that direction, and no chain of rules ever leads back to the costume it started from.
- If several groups have the largest size, any one of them is accepted.

Write the function `largestGroup(n, rules)` (in Python and C: `largest_group`) that returns the costumes of the group.
