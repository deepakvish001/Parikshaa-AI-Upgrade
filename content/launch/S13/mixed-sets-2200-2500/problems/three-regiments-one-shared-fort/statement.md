**Count the groups of three different regiments that can hold a council.** `n` forts are joined by `n − 1` roads, and every fort can be reached from every other. Fort `i` belongs to regiment `g[i]`.

A regiment patrols the smallest **connected** set of forts containing all its own forts. It may include forts of other regiments. A regiment with one fort patrols just that fort.

Three different regiments can hold a **council** when at least one fort is patrolled by all three. Order inside a group does not matter, and a group counts once even if they share many forts.

Write `meetingTrios(n, road, g)` (in Python and C: `meeting_trios`) that returns this count.
