Total the good rows of a stall register and say why the others are refused. A row should be `stall,owner,items,price`, for example `A1,Meena,20,15`.

**Write the function `load_register(rows)`.** **It returns a pair** `(total, problems)`. `total` is the sum of `items * price` over all **accepted** rows. `problems` lists `(row_number, reason)` for refused rows, in order; rows are numbered from 1.

A row that is empty or only spaces is skipped: neither accepted nor refused, but it keeps its number. Split other rows at every comma and remove spaces around each field. Refuse a row with the **first** reason that applies:

1. `wrong field count`: not exactly 4 fields;
2. `empty NAME`: the first empty field, where NAME is `stall`, `owner`, `items` or `price`;
3. `bad items`: `int()` does not accept it, or it is below 0;
4. `bad price`: `int()` does not accept it, or it is below 1;
5. `repeated stall`: an earlier **accepted** row has the same stall.
