Mithai dukaan ke orders ke liye classes `OrderKey` aur `OrderBook` likho. Order **customer name aur delivery day** se pehchana jaata hai, aur din baad mein usi `OrderKey` object par badal sakta hai.

`OrderKey(String name, int day)` mein `int day()` aur `void setDay(int day)`; name aur day barabar hon to do keys equal. `OrderBook` har key ka amount `HashMap` mein rakhta hai:
- `boolean add(OrderKey key, int amount)`: equal key booked ho to `false`; warna rakho, `true`.
- `boolean move(OrderKey key, int day)`: `key` pehle store hui thi. Uska din `day` karo taaki order **phir bhi mil sake**. Usi naam ka doosra order us din ho to kuch mat badlo, `false`. Apne hi din par move `true`.
- `int amountOf(OrderKey key)`: equal key ka amount, ya `-1`.

Program safal bookings ki keys rakhta hai aur `1, 2, 3, ...` number deta hai.
