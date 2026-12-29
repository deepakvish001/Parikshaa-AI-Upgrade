**`OrderDesk` aur `RefundDesk` classes aur `wireShop` function likho**, taaki har desk sirf un parts se kaam kare jo use diye gaye hain.

Ye parts diye hue hain:

- `Catalog` mein `priceOf(item)` hai: abhi ka daam rupaye mein, ya `0` jab item nahi bikta.
- `Messenger` mein `send(customer, text)` hai.
- `Ledger()` `0` se shuru hota hai; `add(amount)` use badalta hai, `total()` use batata hai.
- `Shop(orders, refunds, ledger)` sirf teeno objects ko rakhta hai.

Tum likhoge:

- `OrderDesk(catalog, ledger, messenger)` jisme `order(customer, item, count)` hai. Cost abhi ka daam guna `count` hai. Cost ledger mein jodo, customer ko `paid <cost>` bhejo, aur cost return karo. Item nahi bikta to `-1` return karo, kuch mat jodo aur kuch mat bhejo.
- `RefundDesk(ledger, messenger)` jisme `refund(customer, amount)` hai. `amount` ledger ke total se zyada nahi hai to `-amount` jodo, `back <amount>` bhejo aur true return karo. Warna false return karo, kuch mat badlo aur kuch mat bhejo.
- `wireShop(catalog, messenger)` ek naya `Ledger` banata hai aur `Shop` return karta hai. Dono desk aur shop **wahi ek ledger** rakhte hain. Har call ek alag shop banati hai.

Program do shop banata hai, `north` aur `south`, aur unhe baari baari chalata hai. Wo khud bhi ek `OrderDesk` banata hai, apne test parts ke saath.

Python mein naam `price_of` aur `wire_shop` hain. Java mein `wireShop` class `Wiring` ka static method hai.
