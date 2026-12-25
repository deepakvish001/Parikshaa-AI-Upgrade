A costume room has `n` costumes. It also has `m` rules `a b`: costume `a` can be restitched into costume `b`. A rule works only in that direction, and no chain of rules ever leads back to the costume it started from.

For an exhibition the room wants costumes of which **none can be turned into another one of them**, neither by one rule nor by a chain of several rules. A chain may pass through costumes that are not in the exhibition.

**Find the largest such group.** Print its size and its costumes in increasing order. If several groups have the largest size, any one of them is accepted.

Write the function `largestGroup(n, rules)` (in Python and C: `largest_group`) that returns the costumes of the group.
