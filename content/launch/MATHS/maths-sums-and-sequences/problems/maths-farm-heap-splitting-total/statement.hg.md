Verma ji ke farm par aam ke dher ko size ke hisaab se aise sort karte hain:

- `1` aam wala dher pehle se ho chuka hai. Us par `0` minute lagte hain.
- `m` aam wale dher ko, `m ≥ 2`, pehle tola jaata hai, jisme `m` minute lagte hain. Phir use `floor(m/2)` aur `ceil(m/2)` aam ke do dheron me baanta jaata hai. Har naya dher isi tarah, ek ke baad ek, handle hota hai.

Yahan `floor(x)` matlab `x` ko neeche round karna aur `ceil(x)` matlab `x` ko upar round karna.

`m` aam ke dher ke kul minutes ko `E(m)` kahte hain. Jaise `E(3) = 3 + E(1) + E(2) = 5`.

`l` se `r` tak har size ka dher aata hai. **`E(l) + E(l+1) + ... + E(r)` ko modulo `1000000007` nikalo.** Aise `t` sawaalon ke jawab do.

Function `totalMinutes(l, r)` likho (Python aur C me: `total_minutes`) jo ye value lautaye.
