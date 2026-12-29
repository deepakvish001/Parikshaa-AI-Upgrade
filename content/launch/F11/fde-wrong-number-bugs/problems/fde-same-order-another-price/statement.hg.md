`price_orders` ki galti dhoondo aur theek karo: wo un orders par daam lagata hai jo bakery branches central kitchen ko bhejti hain.

**Customer ne kya dekha.** "Hamari pahaad wali branch Mukteshwar ka bill shehar ke daam par bana. Wahi order akela dobara bheja to sahi aaya. Poori raat ka kaam phir chalaya to phir galat. Raat ke pehle orders hamesha sahi hote hain."

**`price_orders(orders, zones, book)` ko** aise kaam **karna chahiye**. Har order mein `no`, `branch`, `day` aur `lines` hain; har line mein `item` (ek code), `size` (gram) aur `qty`.

- `zones` har branch ka price zone deta hai. `is_weekend(day)` batata hai ki din Saturday ya Sunday hai ya nahi. Dono sahi hain.
- `book.price(item, size, zone, weekend)` ek piece ka daam paise mein lautata hai, ya `None` jab book mein daam nahi. Daam **in chaaron values par depend karta hai, aur kisi cheez par nahi**.
- Order ka total `qty` guna sahi daam ka jod hai. Bina daam wali line kuch nahi jodti, aur uska `[item, size]` `unpriced` mein jaata hai, lines ke kram mein.
- Price book dheemi hai: ek run mein **wahi sawaal do baar nahi poochna hai**. "Daam nahi hai" bhi ek jawab hai. Aas paas ka program tumhare sawaal ginta hai.

**Ek list return karo**, har order ka ek dict, usi kram mein: `no`, `total` aur `unpriced`.
