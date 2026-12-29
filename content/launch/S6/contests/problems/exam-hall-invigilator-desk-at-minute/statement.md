**Find every desk at which the invigilator can be after exactly `t` minutes.**

- An exam hall has `n` desks and `m` aisles. Each aisle joins two desks and can be walked both ways.
- The invigilator starts at desk `s` at minute `0`.
- **He never stands still:** in every minute he walks along exactly one aisle to its other end.
- He may turn back at once, and may visit desks and aisles as often as he likes.

Write `possibleDesks(n, s, t, a, b)` (in Python and C: `possible_desks`) that returns the desk numbers in increasing order. Aisle `i` joins `a[i]` and `b[i]`.
