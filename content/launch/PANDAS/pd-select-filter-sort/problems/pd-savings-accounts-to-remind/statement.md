A post office keeps its savings accounts in a table `accounts` with the columns `acc` (account number), `scheme` (a word), `balance` and `days idle` (days since the last deposit). Note the **space** in the name `days idle`.

A letter goes to an account when its `scheme` is **not** equal to `closed_scheme`, and at least one of these holds:
- `balance` is less than `min_balance` **and** `days idle` is more than `idle_limit`,
- `balance` is exactly `0`.

**Write the function `accounts_to_remind(accounts, closed_scheme, min_balance, idle_limit)`.** Return the rows of the accounts that get a letter, in the order of the table.

The program reads many test cases, calls your function once for each and prints the account numbers. A short way to write such a rule is the table's `query` method.
