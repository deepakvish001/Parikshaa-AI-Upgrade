A jewellery fair has `n` stalls and `m` lanes. Each lane joins two different stalls and is covered with either a **gold** carpet (`G`) or a **silver** carpet (`S`). Two stalls may be joined by several lanes. A lane can be walked in either direction.

On the last evening the goldsmiths walk in a procession. It may start at any stall. It must:

- walk along **every lane exactly once**,
- end at the stall where it started,
- change carpet colour at every step: two lanes walked one after the other have different colours, and so do the **last and the first** lane.

**Give the order of the lanes for such a procession, or say that there is none.**

Write the function `processionRoute(n, u, v, colour)` (in Python and C: `procession_route`). Lane `i` (from 1) joins stalls `u[i−1]` and `v[i−1]` and has the carpet `colour[i−1]`. Return the lane numbers in walking order, or an empty list if there is no procession.
