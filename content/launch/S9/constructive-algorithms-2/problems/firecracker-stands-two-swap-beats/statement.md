For the Diwali show, `n` rocket stands are in a row, numbered `1` to `n`. Stand `i` now holds rocket `p[i]`. Every rocket must reach the stand with its own number.

The crew works to a drum. On one **beat** they choose some pairs of stands and swap the two rockets of every chosen pair, all at the same time. A stand can be in **at most one pair** in a beat.

**Find the smallest number of beats, and give the swaps of each beat.** Any valid plan with that number of beats is accepted.

Write the function `swapBeats(n, p)` (in Python and C: `swap_beats`) that returns the beats in order, each one a list of pairs.
