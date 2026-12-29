Add the electricity bill and the unpaid amount to a table of hostel rooms.

`df` has the columns `room`, `units` and `paid`. One unit costs `rate` rupees, and every room also pays a fixed meter charge of `fixed` rupees.

**Write the function `add_dues(df, rate, fixed)`.** **It returns a table** with two more columns, in this order:

- `bill` = units × `rate` + `fixed`;
- `due` = the part of the bill not yet paid. A room that paid the full bill or more has `due` 0.

The rows stay in the same order. **Do not change `df` itself**: the program checks its columns after your function.
