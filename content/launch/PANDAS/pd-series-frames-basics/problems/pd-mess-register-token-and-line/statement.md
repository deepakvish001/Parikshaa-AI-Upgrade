Answer three lookups on a register.

`df` has the columns `name` and `amount`. **Its index is each student's token number.** Tokens are all different but not in order, so token `3` need not be on line 3.

- **by token:** the names from the row of token `a` down to the row of token `b`, both included. Token `a` is never below token `b`;
- **by line:** the names on lines `p` to `q`, both included; the first line is line `1`;
- the `amount` of the student with token `x`.

**Write `look_up(df, a, b, p, q, x)`** that **returns** a Series of names, another Series of names and a number. Keep the register's order.
