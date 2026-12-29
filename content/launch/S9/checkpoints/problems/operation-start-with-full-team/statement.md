**Find the earliest minute at which an operation of `d` minutes without a break can start.** If no such minute exists, the answer is `-1`.

- There are `n` duty slots. Slot `i` is for one doctor with a role `role[i]`: `S` for a surgeon or `A` for an anaesthetist.
- That doctor is present from minute `l[i]` until minute `r[i]`, and is already gone at minute `r[i]`.
- At every moment of the operation at least `p` surgeons and at least `q` anaesthetists must be present. Doctors may change during the operation; only the numbers matter.

Write the function `earliestStart(n, p, q, d, role, l, r)` (in Python and C: `earliest_start`).
