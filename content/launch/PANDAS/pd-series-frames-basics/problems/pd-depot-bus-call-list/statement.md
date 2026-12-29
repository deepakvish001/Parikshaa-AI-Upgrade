Return the bus rows for the asked bus numbers, **in the order they are asked**.

`df` has the columns `bus` (the bus number), `route` and `seats`. Every bus number appears once.

**Write `call_list(df, asked)`.** **Return a DataFrame** with one row for every number in `asked`, in that order (a number may be asked twice, then its row appears twice). The columns are `bus`, `route`, `seats`, in this order, and the index is `0, 1, 2, …` again. Every asked number is in the table.

The program prints the column names, then each row with its index label in front.
