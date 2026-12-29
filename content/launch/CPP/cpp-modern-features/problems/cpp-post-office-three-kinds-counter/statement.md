Write the visitor `Fee` and the functions `sendBack` and `total` for post office items. `Item` is a `std::variant` of `Letter{grams}`, `Parcel{grams, fragile}`, `MoneyOrder{rupees}` and `Returned{due}`.

`visit(Fee{}, item)` gives the item's charge as a `long long`:
- Letter: `5` rupees, plus `2` for every started `20` grams.
- Parcel: `40` for every started `500` grams, plus `25` if fragile.
- MoneyOrder: `1` for every started `100` rupees, but never less than `5`.
- Returned: exactly `due`.

`Item sendBack(const Item& item)` gives a `Returned` whose `due` is half of the item's charge, rounded up. An item that is already `Returned` stays as it is.

`long long total(const vector<Item>& trays)` gives the sum of all charges; the `n` trays hold one item each.

The structs, `Item` and the rest are written.
