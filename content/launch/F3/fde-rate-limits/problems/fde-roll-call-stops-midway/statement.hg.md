Matdaan se pehle ki shaam ek election office voice call service se 3,000 booth officers ko phone karta hai. Incharge kehte hain: "Aapki script har baar do minute baad block ho jaati hai." Service har reply ke **headers** mein script ko dheere chalne ko kehti hai, par script unhe padhti hi nahi.

**`pause_after(reply)` likho**: agli call se pehle kitne second rukna hai. `reply` ek dict hai jisme `"status"`, `"headers"` aur `"got_at"` hain; aakhri wala hamare laptop ka time hai jab reply aaya. Laptop ki ghadi kai minute galat ho sakti hai.

Ye headers kaam ke hain; inme se koi bhi gayab ho sakta hai, aur doosre bhi ho sakte hain:

- `Retry-After`: itne second ruko.
- `RateLimit-Remaining`: kitni calls bachi hain.
- `RateLimit-Reset`: **service ki ghadi** ka wo time jab ginti phir se shuru hogi.
- `Server-Time`: service ki ghadi ka time jab usne jawab diya.

Header ke naam mein chhote aur bade letters kaise bhi mile ho sakte hain. In chaaron ki value ek text hai jisme poora number hai, kabhi aas paas spaces ke saath. Time seconds mein hai. Jo rule pehle fit ho, wahi lo:

1. `Retry-After` maujood hai, status chahe jo ho: utne second.
2. Kuch nahi bacha (`RateLimit-Remaining` `0` hai, ya status `429` hai) aur `RateLimit-Reset` maujood hai: `Server-Time` se reset tak ke seconds, aur `Server-Time` na ho to `got_at` se. Reset beet chuka ho to `0`.
3. Status `429` hai: `60` second.
4. Warna `0`.
