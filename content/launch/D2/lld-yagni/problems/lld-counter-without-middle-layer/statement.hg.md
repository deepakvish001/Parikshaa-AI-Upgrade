**`Counter` class ko aise likho ki wo stock se khud baat kare**, beech mein koi class na ho, aur kaam karte karte apna stock badal sake.

Starter mein har call `Counter` se `StockService` aur `StockGateway` hokar stock tak jaati hai. Ye do layers zyada tar call ko bas aage badhati hain. Par har ek stock ko apne paas rakhti hai, isliye `useStock` un tak nahi pahunchta, aur har sawaal ek se zyada baar poochha jaata hai. Stock ab doosri building mein hai, aur uski har call ke paise lagte hain.

`Stock` interface diya hua hai: `count(item)` batata hai kitne hain, ya unknown item ke liye `-1`. `change(item, by)` known item mein `by` jodta hai, jo negative bhi ho sakta hai.

- `Counter(stock)`: counter jo `stock` se bechta hai.
- `left(item)` count return karta hai, aur unknown item ke liye `0`.
- `sell(item, n)` is kram mein dekhta hai:
  - `limit` jab `n` `10` se zyada ho. Stock ko koi call nahi jaati.
  - `unknown` jab stock item ko nahi jaanta.
  - `short` jab `n` se kam hon.
  - warna `n` ghata deta hai aur `sold` return karta hai.
- `restock(item, n)` unknown item ke liye `unknown` return karta hai, warna `n` jodta hai aur `ok` return karta hai. Iski koi limit nahi.
- `useStock(stock)`: ab se saari calls is stock par jaati hain.

Limit se upar wale `sell` ko chhodkar, `left`, `sell` aur `restock` `count` ko theek ek baar call karte hain. `change` ek baar call hota hai, aur sirf tab jab kuch bika ya joda gaya. Counter banana aur `useStock` kuch call nahi karte.

Kai counters ek hi stock istemal kar sakte hain, aur program bhi use badalta hai. Python mein method ka naam `use_stock` hai.
