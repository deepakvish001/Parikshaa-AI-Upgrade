Pick the savings accounts that should get a letter.

`accounts` has the columns `acc` (account number), `scheme` (a word), `balance` and `days idle` (days since the last deposit; the name has a **space**).

An account gets a letter when its `scheme` is **not** `closed_scheme`, and at least one of these holds:
- `balance` is less than `min_balance` **and** `days idle` is more than `idle_limit`,
- `balance` is exactly `0`.

**Write `accounts_to_remind(accounts, closed_scheme, min_balance, idle_limit)`.** **Return those rows**, in the order of the table.

The program calls your function for many test cases and prints the account numbers. The table's `query` method is a short way to write such a rule.
