**`HoldDesk` class likho**, jo ek seat kisi insaan ke liye kuch minute rok kar rakhti hai, jab tak wo pay na kare ya time khatam na ho.

`Clock` interface diya hua hai: `now()` abhi ka minute return karta hai. Wo kabhi peeche nahi jaata. Sirf isi clock ko istemal karo, asli time ko kabhi nahi, aur apna koi thread ya timer mat chalao.

- `HoldDesk(seats, clock, minutes)`: saari seats khaali hain. Minute `t` par bana hold tab tak chalta hai jab tak `now() < t + minutes`. Minute `t + minutes` se wo khatam hai, aur seat phir khaali hai.
- `hold(seat, person)`: khaali seat ab is insaan ke liye held hai: `true`. Isi insaan ka apna hold us par abhi chal raha ho: `true`, par uska ant **aage nahi badhta**. Baaki har case mein `false`.
- `pay(seat, person)`: is insaan ka hold abhi chal raha ho to seat hamesha ke liye sold: `true`. Warna `false`, tab bhi jab hold khatam ho chuka ho aur seat kisi aur ne na li ho.
- `release(seat, person)`: is insaan ka hold abhi chal raha ho to seat khaali: `true`. Warna `false`.
- `state(seat)`: `"free"`, `"held"`, `"sold"`, ya us seat ke liye `"unknown"` jo list mein nahi hai. Baaki methods aisi seat par `false` return karte hain.
- `freeCount()`: abhi kitni seats khaali hain.

**Saare methods bahut threads se ek saath call ho sakte hain.** Ek hi seat ka payment aur naya hold ek hi minute par kabhi dono safal na hon.
