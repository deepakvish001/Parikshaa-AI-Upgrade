`n` boats have signed up for a village race, and their entries are numbered `1` to `n`. Boat `i` has length `a_i`. A race uses only the entries `l` to `r`.

In that race, a boat can take part only if **some other boat among the entries `l` to `r`** has a length that differs from its own by **at most `D`**. A boat may be the partner of many boats. The other boats sit out.

**For each of the `q` races, find the number of boats that sit out.**

Write the function `sitOut(D, lengths, races)` (in Python and C: `sit_out`) that returns one number for each race.
