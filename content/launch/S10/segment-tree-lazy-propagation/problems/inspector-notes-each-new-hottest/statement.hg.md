Range changes ke saath, `l` se `r` chalte hue inspector kitne record likhta hai, ye gino.

`n` transformers ek line me hain, transformer `i` ka temperature `temp[i]`, jo negative ho sakta hai.

`q` events hain:

- `1 l r x`: `l` se `r` ke har transformer ka temperature `x` se badalta hai (`x` negative ho sakta hai).
- `2 l r`: transformer `l` se `r` tak kram se chalo, pehla likho, uske baad sirf wahi jo is walk me **paar kiye har transformer se strictly garam** ho. **Kitne likhe jaate hain?**

Har walk nayi hai.

Function `notedCounts(n, temp, ops)` likho (Python aur C me: `noted_counts`) jo har walk ki ginti lautaye.
