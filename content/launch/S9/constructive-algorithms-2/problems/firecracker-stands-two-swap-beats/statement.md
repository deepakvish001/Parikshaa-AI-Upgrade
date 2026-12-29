**Find the smallest number of beats that brings every rocket to its own stand, and give the swaps of each beat.** Any valid plan with that number of beats is accepted.

- `n` stands are numbered `1` to `n`. Stand `i` now holds rocket `p[i]`.
- In one **beat** you choose some pairs of stands and swap the two rockets of every chosen pair, all at the same time.
- A stand can be in **at most one pair** in a beat.

Write the function `swapBeats(n, p)` (in Python and C: `swap_beats`) that returns the beats in order, each one a list of pairs.
