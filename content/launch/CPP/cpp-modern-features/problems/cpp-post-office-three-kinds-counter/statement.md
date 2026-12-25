A small post office keeps its items in `n` numbered trays, one item in each. An item is a `Letter{grams}`, a `Parcel{grams, fragile}`, a `MoneyOrder{rupees}` or a `Returned{due}`, and `Item` is a `std::variant` of these four.

**Write the visitor `Fee`, and the functions `sendBack` and `total`.**

- `visit(Fee{}, item)` gives the charge of the item as a `long long`.
- Letter: `5` rupees, plus `2` for every started `20` grams.
- Parcel: `40` for every started `500` grams, plus `25` if it is fragile.
- MoneyOrder: `1` for every started `100` rupees, but never less than `5`.
- Returned: exactly `due`.
- `Item sendBack(const Item& item)` gives a `Returned` whose `due` is half of the item's charge, rounded up. An item that is already `Returned` stays as it is.
- `long long total(const vector<Item>& trays)` gives the sum of all charges.

The structs, `Item` and the program around your code are written for you.
