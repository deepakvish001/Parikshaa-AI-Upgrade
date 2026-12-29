There are `k` singers, and singer `i` may sing any one note from `1` to `c[i]`, each on their own. **Find the sum, over all possible singings, of the highest note, modulo 1000000007.**

- A **singing** is one full choice of notes, one note per singer.
- Two singings are different if at least one singer has a different note.

Write the function `loudestTotal(k, c)` (in Python and C: `loudest_total`) that returns this sum.
