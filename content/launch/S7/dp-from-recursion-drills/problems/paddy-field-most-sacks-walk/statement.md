Find the most sacks a tractor can load going from the top-left plot to the bottom-right plot.

- The farm is a grid with `r` rows and `c` columns. Some full sacks lie on every plot.
- From a plot it moves only **right** or **down**, one plot at a time.
- It loads all the sacks of every plot it enters, including the first and the last.

**Return the largest number of sacks on one trip.**

Write the function `mostSacks(r, c, field)` (in Python and C: `most_sacks`) that returns this number.
