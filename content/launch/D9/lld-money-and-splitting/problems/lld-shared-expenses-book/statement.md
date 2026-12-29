**Write the classes `EqualSplit`, `ExactSplit`, `PercentSplit` and `ExpenseBook`**, which keep the shared costs of a flat.

The interface `Split` is given: `shares(total, count)` returns `count` whole numbers, the part of each person in the order of the people, or an empty list when it cannot divide.

- `EqualSplit()`: everyone bears `total / count`, rounded down. The rupees left over go to the first people, one each.
- `ExactSplit(amounts)`: the given amounts. Empty list when there are not `count` of them or their sum is not `total`.
- `PercentSplit(percents)`: `percent` % of `total`, rounded down; the rupees left over go to the first people, one each. Empty list when there are not `count` of them or their sum is not 100.
- `ExpenseBook()` starts empty:
  - `addMember(name)` returns true, or false when the name is already there.
  - `addExpense(payer, amount, names, split)`: `payer` paid `amount` for the people in `names`; the payer may or may not be one of them. Returns true when it is written down.
  - `balance(name)`: what this person paid minus the parts this person bears, over all expenses. It may be negative. `0` for an unknown name.
  - `owes(from, to)`: the parts of `from` in what `to` paid, minus the parts of `to` in what `from` paid; `0` when that is negative, for an unknown name and for the same person. Other people never matter here.

`addExpense` returns false **and changes nothing** when the payer or anyone in `names` is no member, or when the split's answer does not have one number for each person or does not add up to `amount`.

One split may serve many expenses. The program has a split of its own, `FixedSplit`: everyone bears the same fixed sum, whether or not that makes `total`. The program also uses its lists again and again: after a call it empties the list it gave you and fills it anew.

In Python: `add_member`, `add_expense`.
