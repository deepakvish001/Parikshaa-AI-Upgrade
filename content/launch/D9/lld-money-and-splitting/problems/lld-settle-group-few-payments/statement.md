**Write the classes `FewPayments` and `Group`**: a group of friends shares costs and later settles them with a few payments.

A person's balance is in paise: above `0` he is to receive money, below `0` he has to pay. `Payment(payer, receiver, amount)` and the interface `Planner` are given. `plan(balances)` gets a map of names to balances and returns the payments that bring all of them to `0`.

`FewPayments()` is a planner. It repeats one step until every balance is `0`:

1. Go through those who have to pay, in alphabetical order. The first who owes exactly what somebody is to receive pays that person (the first one alphabetically).
2. If there is no such pair, the one who owes most pays the one who is to receive most, the smaller of the two amounts. Ties: alphabetical order.

`Group(planner)` starts without members:

- `join(name)`: `false` if he is a member already.
- `spend(payer, amount, names)`: `payer` paid `amount` for the people in `names`, in equal parts. The paise left over go one each to the first names of the list. `payer` need not be in it. Returns `false` if somebody is not a member or a name comes twice.
- `pay(payer, receiver, amount)`: one member gave another money, any amount. Returns `false` if one is not a member or both are the same.
- `leave(name)`: only a member with balance `0` can leave, otherwise `false`.
- `balance(name)`: `0` for a stranger.
- `usePlanner(planner)`: use this planner from now on.
- `suggest()`: the planner's payments for all the members, in its order. No balance changes.
- `settle()`: the same list, and each payment is also recorded.

A refused call changes nothing. The program has several groups and a planner of its own. **A planner may change the map it gets**; the group must not suffer from it.

In Python it is `use_planner`.
