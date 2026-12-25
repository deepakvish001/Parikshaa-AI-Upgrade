The desert has `n` forts joined by `n − 1` roads, and every fort can be reached from every other. Each fort belongs to one regiment: fort `i` belongs to regiment `g[i]`.

A regiment patrols the smallest set of forts that contains all its own forts and is **connected** by roads. This set may contain forts of other regiments. A regiment with only one fort patrols just that fort.

Three different regiments can hold a **council** when there is at least one fort that all three of them patrol.

**Count the groups of three different regiments that can hold a council.** The order inside a group does not matter, and a group counts once even if the three share many forts.

Write the function `meetingTrios(n, road, g)` (in Python and C: `meeting_trios`) that returns this count.
