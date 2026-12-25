A hospital wants to do a long operation that lasts `d` minutes without a break. There are `n` duty slots of doctors. Slot `i` is for one doctor, with a role `role[i]`: `S` for a surgeon or `A` for an anaesthetist. That doctor is in the hospital from minute `l[i]` until minute `r[i]`, and is already gone at minute `r[i]`.

At every moment of the operation at least `p` surgeons and at least `q` anaesthetists must be present. Doctors may change during the operation; only the numbers matter.

**Find the earliest minute at which the operation can start.** If no such minute exists, the answer is `-1`.

Write the function `earliestStart(n, p, q, d, role, l, r)` (in Python and C: `earliest_start`).
