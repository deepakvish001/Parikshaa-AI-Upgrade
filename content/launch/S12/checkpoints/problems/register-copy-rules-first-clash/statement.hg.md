**`q` niyamon ko kram se padho. Wo pehla niyam `t` batao jo apne se pehle wale saare niyamon ke saath sach nahi ho sakta, aur free pages ki ginti `f` bhi.** Agar saare niyam ek saath sach ho sakte hain, to `t = 0`.

- Register me `n` pages ek line me hain, number `1` se `n`. Har page par ek anjaan vote count hai, koi bhi integer (negative bhi ho sakta hai).
- Niyam `a b len d` kehta hai: `0` se `len - 1` tak har `i` ke liye, page `b + i` ka count = page `a + i` ka count + `d`. Dono hisse overlap bhi kar sakte hain.
- `f` ke liye sirf niyam `t` se pehle wale niyam lo (`t = 0` ho to saare). `f` un pages ki sabse badi ginti hai jinke counts bilkul apni marzi se chune ja sakte hain, aur baaki har page ka count unse tay ho jaata hai.

Function `firstClash(n, rules)` likho (Python aur C me: `first_clash`) jo `t` aur `f` lautaye.
