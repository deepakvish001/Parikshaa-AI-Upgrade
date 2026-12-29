`n` villages are joined by `n - 1` roads, and you can travel from any village to any other. A trip counts its **rides**: one for each road or ropeway used.

Road `i` joins villages `u[i]` and `v[i]`. When it is closed, the villages fall into two groups. Then **one ropeway** is put up that joins one village of the first group to one village of the second group. Any two such villages may be chosen, also the two ends of the closed road. They are chosen so that the **worst trip**, the largest number of rides needed between any two villages, is as small as possible.

**For every road `i`, find that smallest worst trip when road `i` alone is closed.** Each road is considered on its own, with all the others open and no earlier ropeway left standing.

Write the function `worstTrips(n, u, v)` (in Python and C: `worst_trips`) that returns the `n - 1` answers in the order of the roads.
