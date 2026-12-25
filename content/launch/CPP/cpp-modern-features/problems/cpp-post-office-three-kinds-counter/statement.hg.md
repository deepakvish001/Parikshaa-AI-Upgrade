Ek chhota post office apne items `n` numbered trays mein rakhta hai, har tray mein ek item. Item `Letter{grams}`, `Parcel{grams, fragile}`, `MoneyOrder{rupees}` ya `Returned{due}` hota hai, aur `Item` in chaaron ka `std::variant` hai.

**Visitor `Fee`, aur functions `sendBack` aur `total` likho.**

- `visit(Fee{}, item)` item ka charge `long long` mein deta hai.
- Letter: `5` rupaye, aur har shuru hue `20` grams ke `2`.
- Parcel: har shuru hue `500` grams ke `40`, aur fragile ho to `25` extra.
- MoneyOrder: har shuru hue `100` rupaye ka `1`, par `5` se kam kabhi nahi.
- Returned: bilkul `due`.
- `Item sendBack(const Item& item)` ek `Returned` deta hai jiska `due` item ke charge ka aadha hai, upar round karke. Jo item pehle se `Returned` hai wo waisa hi rehta hai.
- `long long total(const vector<Item>& trays)` saare charges ka sum deta hai.

Structs, `Item` aur tumhare code ke aas paas ka program likha hua hai.
