A roller belt in the baggage hall has `n` rollers in a row. Roller `i` stands at height `h[i]`. A bag starts on some roller and moves only to the right, from a roller to the next one:

- if the next roller is **not higher**, the bag rolls by itself;
- if it is higher by at most `P`, a loader must push the bag;
- if it is higher by more than `P`, the bag cannot go there.

One bag gets **at most one push** on its whole trip.

The crew then changes the belt `q` times. Each change adds `x` to the height of every roller from `l` to `r` (`x` may be negative). Changes stay.

**After each change, print the largest number of rollers one bag can visit on a single trip.** The starting roller counts.

Write the function `longestRolls(h, P, changes)` (in Python and C: `longest_rolls`) that returns these `q` numbers.
