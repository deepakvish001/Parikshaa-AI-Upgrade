A tailor has `n` orders in a fixed line, and order `i` needs thread of colour `col[i]`. She splits the line into exactly `k` working days: each day takes the next orders of the line, at least one.

On each day, for every colour used that day, the spool is put on the machine at the **first** order of that colour and taken off after its **last** order of that day. Renting costs 1 rupee for every step between them: if the first such order is at position `p` of the line and the last is at position `q`, that colour costs `q − p` for that day.

**Find the smallest total rent over all k days.**

Write the function `minRent(n, k, col)` (in Python and C: `min_rent`) that returns this number.
