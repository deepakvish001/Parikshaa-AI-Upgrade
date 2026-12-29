**For each of the `q` races, find the number of boats that sit out.**

- There are `n` boats, numbered `1` to `n`. Boat `i` has length `a_i`.
- A race uses only the entries `l` to `r`.
- In that race, a boat can take part only if **some other boat among the entries `l` to `r`** has a length that differs from its own by **at most `D`**. The other boats sit out.
- A boat may be the partner of many boats.

Write the function `sitOut(D, lengths, races)` (in Python and C: `sit_out`) that returns one number for each race.
