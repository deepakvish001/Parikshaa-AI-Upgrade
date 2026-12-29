Class `Member` private fields ke saath likho: library member jo books rakh sakta hai aur fine de sakta hai.

- `Member(String name, int limit)`: zyada se zyada `limit` books; shuru mein koi book aur fine nahi.
- `Member(String name)`: wahi, limit `2`, `this(...)` se.
- `boolean borrow()`: ek aur book. `limit` books hon ya koi bhi fine ho to refuse.
- `boolean giveBack(int late)`: `late` din late ek book wapas. Book na ho to refuse. Pehle `3` din free, uske baad har late din fine `5` badhta hai.
- `boolean pay(int amount)`: fine ghatao. `amount` `1` se kam ya fine se zyada ho to refuse.
- `public String toString()`: `name books=b fine=f`.

Refuse hui request `false` deti hai aur kuch nahi badalta. `main` likha hua hai.
