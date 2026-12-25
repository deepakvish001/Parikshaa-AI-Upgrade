The mess keeps a record for every diner: a name, a meal plan and the prices of the plates eaten.

**Write `Diner` as a dataclass** with these fields, in this order:

- `name`, a string, always given,
- `plan`, a string, `"veg"` when not given,
- `orders`, a list of numbers, a **new empty list for every diner** when not given.

It also has a method `total()` that returns the sum of `orders`.

The program makes diners, adds prices to one list, prints whole records as dataclasses print them, such as `Diner(name='anu', plan='veg', orders=[30])`, compares two records with `==`, and copies a record with `dataclasses.replace`. One diner's plates must never show up in another's list.
