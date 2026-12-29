**`AuctionHouse` class likho**: wo ek saath kai auctions chalata hai aur logon ke liye ek limit tak khud bhi bid karta hai. Uske peeche kaunsi classes hon, ye tum tay karo.

Teen interfaces diye hue hain; program unhe implement karta hai:

- `Clock`: `now()`, time minutes mein.
- `StepRule`: `step(price)`, is price par kam se kam kitna badhana hai.
- `Watcher`: `outbid(item, name, price)`, `sold(item, name, price)`, `unsold(item)`. Inhe tum call karte ho.

`AuctionHouse(clock, watcher, extra)`:

- `open(item, start, reserve, minutes, rule)`: auction ab se `minutes` baad khatam hoti hai. Ye item kabhi bhi khul chuka ho to `false`.
- `next(item)`: agli bid kam se kam kitni ho: pehle `start`, baad mein price plus uska step.
- `price(item)` aur `leader(item)`: sabse oonchi bid aur uska bidder, pehli bid se pehle `0` aur `-`.
- `ends(item)`: khatam hone ka minute.
- `bid(item, name, amount)` pehla word deta hai jo fit ho: `unknown` item, `closed` (end minute se hi), `leading` (khud leader), `low` (`next` se kam), warna `ok`.
- `autoBid(item, name, limit)`: ab se house `name` ke liye `limit` tak bid karta hai aur use apni line mein rakhta hai. `unknown`, `closed`, `low` (`limit` `next` se kam, leader ke liye bhi) ya `ok` deta hai. Nayi limit purani ki jagah leti hai aur line mein wahi jagah rakhti hai.
- `stop(item, name)`: `name` ki automatic bids band karta hai; jo bid ho chuki wo rehti hai. Koi thi hi nahi to `false`. Baad ka `autoBid` line ke end mein jaata hai.
- `closeEnded()`: har wo auction band karta hai jiska end aa gaya, har ek ko sirf ek baar: jiska end pehle hai wo pehle, phir khulne ke order mein. Price kam se kam `reserve` ho to `sold` call karta hai, warna `unsold`. Kitni band ki, wo return karta hai.

**`bid` ya `autoBid` ke har `ok` ke baad house jawab deta hai**: jab tak line mein koi aisa hai jo leader nahi hai aur jiski limit kam se kam `next` hai, unme se pehla insaan theek `next` ki bid karta hai.

Phir, agar call se pehle koi leader tha aur ab nahi hai, to uske liye `outbid` ek baar call hota hai, jo price ab hai uske saath. Aur agar `extra` se kam minute bache hain, to end ab se `extra` minute baad chala jaata hai.

Anjaan item ke liye `next`, `price` aur `ends` `0` hain, `leader` `-` hai aur `stop` `false` hai. Python mein: `auto_bid` aur `close_ended`.
