Ek ledger me `n` share orders hain. Positive number `v` matlab "`v` shares kharido", negative matlab "`-v` shares becho", aur `0` kuch nahi karta. **Har type 2 request ke liye batao ki end me club ke paas kitne shares hain.**

Holding kabhi `0` se kam ya `L` se zyada nahi ho sakti. Order **jitna ho sake utna hi** fill hota hai: buy `L` par rukti hai, sale `0` par, aur us order ka bacha hissa hamesha ke liye drop ho jaata hai.

`q` requests diye gaye order me handle karo:

- `1 i v`: order `i` galat tha; ab se wo `v` hai.
- `2 l r x`: `x` shares se shuru karo aur sirf orders `l, l+1, ..., r` isi order me chalao. Ye replay ledger me kuch nahi badalta.

Function `replayLedger(limit, orders, requests)` likho (Python aur C me: `replay_ledger`) jo jawab lautaye. Ek request chaar numbers ki hai; type 1 me aakhri number `0` hai.
