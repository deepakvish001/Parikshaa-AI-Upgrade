The mess register is a table with the columns `name` and `amount`. **Its index is the token number** of each student. Tokens are all different, but they are not in order, so token `3` need not be on line 3.

The warden asks three things at once:

- **by token:** the names from the row of token `a` down to the row of token `b`, both included. Token `a` is never below token `b` in the register;
- **by line:** the names on lines `p` to `q`, both included, where the first line is line `1`;
- the `amount` of the student with token `x`.

**Write the function `look_up(df, a, b, p, q, x)`** that returns these three answers: a Series of names, another Series of names and a number. Keep the register's order.
