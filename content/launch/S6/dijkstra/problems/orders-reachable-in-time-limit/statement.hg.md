**Gino ki kitne orders `T` minute ke andar deliver ho sakte hain.**

- Kitchen town ke point `1` par hai. Town me `n` points aur `m` **one-way** lanes hain, har lane me tay minute lagte hain.
- `k` orders hain, har ek ka ek delivery point. Do orders ka point same ho sakta hai.
- Har order ka alag rider minute `0` par kitchen se sabse tez route se nikalta hai.
- Theek minute `T` par pahunchna time par hai. Jis order ke point tak pahunch nahi sakte, wo nahi gina jaata.

`ordersInTime(n, lanes, orders, T)` likho (Python aur C me: `orders_in_time`), jahan har lane `(u, v, minutes)` hai.
