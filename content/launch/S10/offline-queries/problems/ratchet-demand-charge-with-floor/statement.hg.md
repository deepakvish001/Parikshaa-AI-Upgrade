Har sawaal ke liye din `l` se `r` tak loads ke running maximum ko jodo, jo kabhi `f` se neeche na ho.

`a_i` din `i` ka sabse bada load hai. Din `l` se shuru bill `l` se aage har din `i` ke liye **din `l` se din `i` tak ka sabse bada load** charge karta hai. Koi din `f` se kam charge nahi hota.

To din `i` ka kharch `max(f, a_l, a_{l+1}, …, a_i)` hai.

**Har sawaal `l, r, f` ke liye din `l` se `r` ka total kharch lautao.** Sawaal independent hain.

Function `demandBills(a, ls, rs, fs)` likho (Python aur C me: `demand_bills`) jo har sawaal ka ek total lautaye.
