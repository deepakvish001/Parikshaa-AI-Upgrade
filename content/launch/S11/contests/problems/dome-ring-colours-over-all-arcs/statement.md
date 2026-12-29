`n` lamps are fixed in a circle. Lamp `i` has colour `c_i`, and lamp `n` is next to lamp `1`. **Find the sum of the richness of all `n · n` shows.**

- A show picks a start lamp and a length `L` from `1` to `n`, and switches on `L` lamps going clockwise from the start.
- Every pair (start, length) is its own show, so there are `n · n` shows.
- The **richness** of a show is the number of different colours switched on.

Write the function `arcColours(n, c)` (in Python and C: `arc_colours`) that returns this sum.
