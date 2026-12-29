`Coach`, `AcCoach extends Coach` aur `Train` likho. AC coach purana rate board rakhta hai **aur uske aage usi naam ka doosra board** taangta hai; dono alag badle ja sakte hain.

- `Coach(long rate)` mein field `long rate`.
- `AcCoach(long rate, long extra)` inherited field ko `rate` deta hai aur **apna field** `long rate` = `rate + extra` declare karta hai.
- `long printed()`: `Coach` board, dono kisam ke liye.
- `long charged()`: plain coach ka `Coach` board, AC coach ka AC board.
- `Train` coaches `add(Coach c)` ke order mein rakhta hai, `Coach get(int i)` (1 se), `void reprint(int i, long v)` (`Coach` board badalta hai), `void revise(int i, long v)` (AC board; plain coach par kuch nahi) aur `long total()`, `charged()` ka sum.

Program boards **seedha** bhi padhta hai, `Coach` variable se, aur AC coach ke liye `AcCoach` variable se.
