Railway coach par ek rate board hota hai. AC coach wo purana board rakhta hai **aur usi naam ka doosra board** uske aage laga deta hai. Dono boards alag alag likhe ja sakte hain.

**`Coach`, `AcCoach extends Coach` aur `Train` likho.**
- `Coach(long rate)` mein field `long rate` hai.
- `AcCoach(long rate, long extra)` inherited field ko `rate` deta hai aur **apna field** `long rate` declare karta hai jiski value `rate + extra` hai.
- `long printed()` `Coach` wala board return karta hai. Dono kinds ke liye same hai.
- `long charged()` plain coach ke liye `Coach` wala board aur AC coach ke liye AC board return karta hai.
- `Train` coaches ko `add(Coach c)` ke order mein rakhta hai. Usme `Coach get(int i)` (1 se ginti), `void reprint(int i, long v)` jo `Coach` board badalta hai, `void revise(int i, long v)` jo AC board badalta hai (plain coach par kuch nahi hota), aur `long total()` yaani sab coaches ke `charged()` ka sum.

Program boards ko **seedha** bhi padhta hai: `Coach` variable se, aur AC coach ke liye `AcCoach` variable se.
