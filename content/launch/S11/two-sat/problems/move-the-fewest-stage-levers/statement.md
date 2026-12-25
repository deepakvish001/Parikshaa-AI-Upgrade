Backstage there are `n` levers. Each lever is up or down. The stage manager has `m` safety rules. A **wish** is one integer: `+i` means "lever `i` is up", `-i` means "lever `i` is down". Every rule is a pair of wishes, and **at least one of the two must be true**.

The levers are set right now, and this setting obeys all rules. For the next scene the crew needs **a different setting that also obeys all rules**. Moving a lever takes time.

**Find the smallest set of levers to move** so that the new setting is safe and not the same as now. If several smallest sets exist, take the one that contains the smallest lever number. (Two different smallest sets never share a lever.)

Write the function `smallestChange(n, now, rules)` (in Python and C: `smallest_change`) that returns the levers to move in increasing order, or an empty list if the current setting is the only safe one.
