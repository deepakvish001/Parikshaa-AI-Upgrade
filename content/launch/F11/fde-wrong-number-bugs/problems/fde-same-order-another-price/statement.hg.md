Har raat ek program un orders par daam lagata hai jo ek bakery chain ki branches central kitchen ko bhejti hain. Daam head office ki price book mein hain, dheemi line ke us paar, isliye program mile hue jawab yaad rakhta hai.

**Customer ne kya dekha.** "Hamari pahaad wali branch Mukteshwar ka bill shehar ke daam par bana. Hamne wahi order akela dobara bheja, to bill sahi aaya. Poori raat ka kaam phir chalaya, to phir galat. Raat ke pehle orders hamesha sahi hote hain."

**`price_orders(orders, zones, book)` ko** aise kaam **karna chahiye**. Har order mein `no`, `branch`, `day` aur `lines` hain; har line mein `item` (ek code), `size` (gram) aur `qty`.

- `zones` har branch ka price zone deta hai. `is_weekend(day)` batata hai ki din Saturday ya Sunday hai ya nahi. Dono sahi hain.
- `book.price(item, size, zone, weekend)` price book se poochta hai. Ye ek piece ka daam paise mein lautata hai, ya `None` jab book mein iska daam nahi. Daam **in chaaron values par depend karta hai, aur kisi cheez par nahi**.
- Order ka total `qty` guna sahi daam ka jod hai. Bina daam wali line kuch nahi jodti, aur uska `[item, size]` `unpriced` mein jaata hai, lines ke kram mein.
- Line dheemi hai: ek run mein **wahi sawaal do baar nahi poochna hai**. "Daam nahi hai" bhi ek jawab hai.

Har order ke liye ek dict ki list return karo, usi kram mein: `no`, `total` aur `unpriced`. Aas paas ka program ye bhi ginta hai ki tumne book se kitni baar poocha.

Program chalta hai. **Galti dhoondo aur `price_orders` ko theek karo.**
