The mess committee collects feedback slips. A slip has a `slip` number, the student's `roll` number, a `rating` from 0 to 5 and a `comment`. Students often leave parts blank (`NaN`).

A slip **counts** when both `roll` and `rating` are filled in. The comment is optional.

**Write `usable_slips(df)`. `df` has the columns `slip`, `roll`, `rating` and `comment`. Return a DataFrame with only the slips that count, in their old order.**

The given program prints how many slips you kept and their `slip` numbers.
