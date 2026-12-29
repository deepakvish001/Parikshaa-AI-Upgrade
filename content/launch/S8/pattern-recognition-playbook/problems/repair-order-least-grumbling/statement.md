**Find the smallest total of grumble points for a repair shop.**

- There are `n` phones. Phone `i` needs `t[i]` minutes of work, and its owner **grumbles** `w[i]` points for every minute until the phone is ready.
- One repairer fixes one phone at a time, without a break, in any order, starting at minute `0`.
- If phone `i` is ready at minute `C`, its owner grumbles `w[i] × C` points in all.
- **At most one** phone may be sent to the shop next door. It takes no time here and its owner does not grumble.

Write the function `leastGrumbling(t, w)` (in Python and C: `least_grumbling`) that returns it.
