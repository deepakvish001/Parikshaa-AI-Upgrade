**Write `usable_slips(df)`. `df` has the columns `slip`, `roll`, `rating` and `comment`. Return a DataFrame with only the slips that count, in their old order.**

A slip **counts** when both `roll` and `rating` are filled in (not `NaN`). The rating is from 0 to 5 and the comment is optional.

The given program prints how many slips you kept and their `slip` numbers.
