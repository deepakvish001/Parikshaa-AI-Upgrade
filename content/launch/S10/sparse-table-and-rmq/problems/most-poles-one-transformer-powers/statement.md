There are `n` poles in a row. **For each section of poles `l..r`, find the largest number of poles one transformer of the section can feed.**

- The transformer on pole `i` can feed `a[i]` poles in a row, **starting at pole `i` and going towards larger numbers**.
- With `a[i] = 0` it feeds nothing.
- Only **one** transformer of the section is switched on.
- No power goes past pole `r`.

Write the function `mostPoles(a, queries)` (in Python and C: `most_poles`) that **returns one number per query, in order**.
