Record `Sale(String item, int qty, int price)` aur class `Till` likho, taaki galat sale line object ki tarah **kabhi bane hi na**.

Compact constructor mein is order mein check karo aur pehle failure par theek isi message ke saath `IllegalArgumentException` throw karo:
1. `item` mein koi non-letter ho to `bad item`;
2. `qty` `1` se `100` mein na ho to `bad qty`;
3. `price` `1` se `100000` mein na ho to `bad price`.

Phir item **lowercase** mein rakho, to `Bat` aur `bat` same item hain. `Sale` mein `int amount()` (quantity guna price) aur `Sale withQty(int q)` bhi, doosri quantity wali nayi sale, waise hi checked.

`Till.add(Sale s)` sale record karta hai. `long total()` saare amounts ka sum. `int distinct()` alag sales ki ginti: same item, quantity, price ek baar.
