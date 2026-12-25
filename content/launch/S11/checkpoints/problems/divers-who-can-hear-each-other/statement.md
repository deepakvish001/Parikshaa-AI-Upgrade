An aquarium has `n` chambers joined by `n - 1` tunnels, so that there is exactly one way between any two chambers. One diver stays in each chamber. The **distance** between two divers is the number of tunnels on the way between their chambers.

The radio of the diver in chamber `i` sends a voice at most `r[i]` tunnels far. Two different divers are **partners** if **each** of them can hear the other: their distance is at most the reach of both radios.

**For every diver find the number of partners.**

Write the function `countPartners(n, a, b, r)` (in Python and C: `count_partners`), where tunnel `i` joins `a[i]` and `b[i]`. It returns the `n` counts, for chambers `1` to `n`.
