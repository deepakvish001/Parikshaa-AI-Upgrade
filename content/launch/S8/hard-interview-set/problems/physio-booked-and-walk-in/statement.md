**Find the largest number of walk-in patients that can be treated so that every booked patient and every chosen walk-in finishes in time.** If even the booked patients alone cannot all finish in time, print `-1`.

- There are `n` patients. Patient `i` needs `t` minutes without a break, and must be **finished** by minute `d`.
- Work starts at minute `0`. One patient is treated at a time, in any order.
- `b = 1` means **booked**: the patient must be treated.
- `b = 0` means **walk-in**: the patient may be treated or sent home.

Write the function `mostWalkIns(patients)` (in Python and C: `most_walk_ins`).
