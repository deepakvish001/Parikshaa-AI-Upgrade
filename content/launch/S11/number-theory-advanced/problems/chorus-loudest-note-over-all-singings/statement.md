A radio station records a chorus of `k` singers. Singer `i` may sing any one note from `1` to `c[i]`, and each singer chooses on their own. A **singing** is one full choice of notes, one note per singer. The engineer marks each singing with the **highest** note in it.

**Find the sum of these marks over all possible singings, modulo 1000000007.**

Two singings are different if at least one singer has a different note.

Write the function `loudestTotal(k, c)` (in Python and C: `loudest_total`) that returns this sum.
