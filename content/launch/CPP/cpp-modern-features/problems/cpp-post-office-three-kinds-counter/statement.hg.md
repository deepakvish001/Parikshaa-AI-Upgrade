Post office items ke liye visitor `Fee` aur functions `sendBack` aur `total` likho. `Item` `Letter{grams}`, `Parcel{grams, fragile}`, `MoneyOrder{rupees}` aur `Returned{due}` ka `std::variant` hai.

`visit(Fee{}, item)` item ka charge `long long` mein deta hai:
- Letter: `5` rupees, plus har shuru hue `20` grams ke `2`.
- Parcel: har shuru hue `500` grams ke `40`, plus fragile ho to `25`.
- MoneyOrder: har shuru hue `100` rupees ka `1`, par kabhi `5` se kam nahi.
- Returned: theek `due`.

`Item sendBack(const Item& item)` ek `Returned` deta hai jiska `due` item ke charge ka aadha, upar round, ho. Jo pehle se `Returned` hai wo waisa hi rahta hai.

`long long total(const vector<Item>& trays)` saare charges ka sum deta hai; har `n` tray mein ek item hai.

Structs, `Item` aur baaki likha hua hai.
