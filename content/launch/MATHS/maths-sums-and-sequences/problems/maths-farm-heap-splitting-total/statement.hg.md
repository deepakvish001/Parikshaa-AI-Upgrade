**`E(l) + E(l+1) + ... + E(r)` ko modulo `1000000007` nikalo**, jahan `E(m)` `m` aam wale dher ke kul minutes hain:

- `1` aam wale dher par `0` minute lagte hain.
- `m` aam wale dher ko, `m ≥ 2`, tolne me `m` minute lagte hain, phir use `floor(m/2)` aur `ceil(m/2)` aam ke do dheron me baanta jaata hai, har ek isi tarah handle hota hai.

`floor(x)` matlab `x` ko neeche round aur `ceil(x)` matlab `x` ko upar round. Jaise `E(3) = 3 + E(1) + E(2) = 5`. Aise `t` sawaalon ke jawab do.

Function `totalMinutes(l, r)` likho (Python aur C me: `total_minutes`) jo ye value lautaye.
