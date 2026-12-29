Service ke reply ke headers padho aur batao ki agli call se pehle kitne second rukna hai.

Ek election office voice call service se 3,000 booth officers ko phone karta hai. Script dheere chalne ko kehne wale **headers** padhti hi nahi, aur block ho jaati hai.

**`pause_after(reply)` likho.** `reply` ek dict hai jisme `"status"`, `"headers"` aur `"got_at"` hain; aakhri wala hamare laptop ka time hai jab reply aaya. Laptop ki ghadi kai minute galat ho sakti hai.

Inme se koi bhi header gayab ho sakta hai, aur doosre bhi ho sakte hain:

- `Retry-After`: itne second ruko.
- `RateLimit-Remaining`: kitni calls bachi hain.
- `RateLimit-Reset`: **service ki ghadi** ka wo time jab ginti phir se shuru hogi.
- `Server-Time`: service ki ghadi ka time jab usne jawab diya.

Header ke naam mein chhote aur bade letters kaise bhi mile ho sakte hain. Har value ek text hai jisme poora number hai, kabhi aas paas spaces ke saath. Time seconds mein hai.

**Rukne ke seconds return karo**, jo rule pehle fit ho usse:

1. `Retry-After` maujood hai, status chahe jo ho: utne second.
2. Kuch nahi bacha (`RateLimit-Remaining` `0` hai, ya status `429` hai) aur `RateLimit-Reset` maujood hai: `Server-Time` se reset tak ke seconds, aur `Server-Time` na ho to `got_at` se. Reset beet chuka ho to `0`.
3. Status `429` hai: `60`.
4. Warna `0`.
