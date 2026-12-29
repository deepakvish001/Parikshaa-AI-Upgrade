There are `n` levers, each up or down, and `m` rules. A **wish** `+i` means lever `i` is up and `-i` means it is down; each rule is a pair of wishes of which **at least one must be true**. The current setting obeys all rules.

**Find the smallest set of levers to move so that the new setting also obeys all rules and is not the same as now.** If several smallest sets exist, take the one that contains the smallest lever number. (Two different smallest sets never share a lever.)

Write the function `smallestChange(n, now, rules)` (in Python and C: `smallest_change`) that returns the levers to move in increasing order, or an empty list if the current setting is the only safe one.
