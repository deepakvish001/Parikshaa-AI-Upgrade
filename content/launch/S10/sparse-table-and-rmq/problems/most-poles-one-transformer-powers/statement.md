A street has `n` poles in a row. The transformer on pole `i` can feed `a[i]` poles in a row, **starting at pole `i` and going towards larger numbers**. With `a[i] = 0` it feeds nothing.

Work is done on one street section, the poles `l..r`. Only **one** transformer of the section is switched on, and no power goes past pole `r`.

**For each section, find the largest number of poles one transformer can feed.**

Write the function `mostPoles(a, queries)` (in Python and C: `most_poles`) that returns one number per query, in order.
