For every diver, count the partners.

- `n` chambers are joined by `n - 1` tunnels, with exactly one way between any two chambers. One diver stays in each chamber.
- The **distance** between two divers is the number of tunnels between their chambers.
- The radio of the diver in chamber `i` reaches at most `r[i]` tunnels far.
- Two different divers are **partners** if **each** can hear the other: their distance is at most the reach of both radios.

Write the function `countPartners(n, a, b, r)` (in Python and C: `count_partners`), where tunnel `i` joins `a[i]` and `b[i]`. **Return the `n` partner counts, for chambers `1` to `n`.**
