Cricket ground ke paas ek mithai shop match wale din ke orders book karti hai. Order **customer ke naam aur delivery ke din** se pehchaana jaata hai. Din baad mein usi `OrderKey` object par badla ja sakta hai.

**Classes `OrderKey` aur `OrderBook` likho.** `OrderKey(String name, int day)` mein `int day()` aur `void setDay(int day)` hain, aur do keys tab equal hain jab naam aur din dono equal hon. `OrderBook` har key ke liye amount ek `HashMap` mein rakhta hai:

- `boolean add(OrderKey key, int amount)`: agar equal key pehle se booked hai to `false`; warna store karo aur `true`.
- `boolean move(OrderKey key, int day)`: `key` wahi object hai jo pehle store hua tha. Uska din `day` karo taaki order **baad mein bhi mil sake**. Agar usi naam ke kisi aur order ka wahi din hai to kuch mat badlo aur `false` do. Apne hi din par move `true` deta hai.
- `int amountOf(OrderKey key)`: equal key ka booked amount, ya `-1`.

Program safal bookings ke key objects rakhta hai aur unhe `1, 2, 3, ...` number deta hai.
