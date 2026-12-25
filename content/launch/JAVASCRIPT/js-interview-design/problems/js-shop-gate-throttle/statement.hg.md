Ek dukaan ka gate speaker se logon ko namaste karta hai. Jab bahut log saath aayein, to speaker lagataar nahi bolna chahiye.

**`throttle(fn, wait, clock)` likho.** Ye ek function `gate` return karta hai. Time sirf `clock` se milta hai: `clock.now()`, `clock.setTimeout(f, ms)` jo id deta hai, aur `clock.clearTimeout(id)`.

- Jab koi window khuli nahi ho, `gate` call karne par `fn` **turant** chalta hai aur `wait` ms ki window khulti hai.
- Khuli window ke andar call par `fn` nahi chalta. Call yaad rakhi jaati hai, aur pehle yaad wali ki jagah leti hai.
- Window khatam hone par agar koi call yaad hai, to `fn` usi call ke arguments aur `this` ke saath chalta hai, aur **nayi window** khulti hai. Kuch yaad nahi to koi window khuli nahi rehti.
- `gate.flush()`: koi call yaad hai to use abhi chalao, purani window band karke nayi kholo. Warna kuch mat karo.
- `gate.cancel()`: yaad wali call bhool jao aur window band karo.

`fn` ko wahi `this` aur arguments milne chahiye jo `gate` ki call ke the. Time `T` par due timer, `T` par hone wali har cheez se pehle chalta hai.
