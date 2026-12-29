After each height change, find the largest number of rollers one bag can visit on a single trip.

There are `n` rollers in a row, and roller `i` stands at height `h[i]`. A bag starts on some roller and moves only right, one roller at a time:

- if the next roller is **not higher**, the bag rolls by itself;
- if it is higher by at most `P`, the bag needs a push;
- if it is higher by more than `P`, the bag cannot go there.

One bag gets **at most one push** on its whole trip.

There are `q` changes. Each adds `x` to the height of every roller from `l` to `r` (`x` may be negative). Changes stay.

**After each change, print that largest number.** The starting roller counts.

Write the function `longestRolls(h, P, changes)` (in Python and C: `longest_rolls`) that returns these `q` numbers.
