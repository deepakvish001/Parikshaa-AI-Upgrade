Write three library fine rules, each computing its fine from its parent's `fine`.

The class `LoanRule` is written: `fine(days)` is `rate * days` (each book has its own daily `rate`), and `bill(days)` adds a paper charge of `5` when the fine is above zero.

Each rule has the same constructor as its parent:

- `ChildRule` (child of `LoanRule`): half of the `LoanRule` fine, rounded down.
- `RareRule` (child of `LoanRule`): the `LoanRule` fine plus `40` when `days` is above zero, else `0`.
- `AtlasRule` (child of `RareRule`): twice the `RareRule` fine.

The program keeps all rules as `LoanRule` pointers.
