One physiotherapist in a hospital has a list of `n` patients. Patient `i` needs `t` minutes without a break, and must be **finished** by minute `d`. Work starts at minute `0`, and only one patient is treated at a time, in any order.

A patient with `b = 1` is **booked**: they must be treated. A patient with `b = 0` is a **walk-in**: they may be treated or sent home.

**Find the largest number of walk-ins that can be treated, so that every booked patient and every chosen walk-in finishes in time.** If even the booked patients alone cannot all finish in time, print `-1`.

Write the function `mostWalkIns(patients)` (in Python and C: `most_walk_ins`).
