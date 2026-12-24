A repair shop has `n` phones waiting. Phone `i` needs `t[i]` minutes of work, and its owner is charged up: he **grumbles** `w[i]` points for every minute until his phone is ready.

There is one repairer. He fixes one phone at a time, without a break, in any order he likes, starting at minute `0`. If phone `i` is ready at minute `C`, its owner grumbles `w[i] × C` points in all.

The shop may send **at most one** phone to the shop next door. That phone takes no time here and its owner does not grumble.

**Find the smallest total of grumble points.**

Write the function `leastGrumbling(t, w)` (in Python and C: `least_grumbling`) that returns it.
