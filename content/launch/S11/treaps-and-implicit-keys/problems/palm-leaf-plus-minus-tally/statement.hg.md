Ek row me folios hain, aur jagah `i` wale folio par `a_i` lines hain. Ye kaam ek ke baad ek karo:

- `1 l r p`: jagah `l` se `r` tak ke folios ek block ki tarah uthao; baaki gap bhar dete hain. Block ko usi order me, bache hue folios ke pehle `p` folios ke theek baad rakho (`p = 0` matlab sabse aage).
- `2 l r`: jagah `l` se `r` wale block ko palat do, yaani uske folios ulte order me aa jaate hain.
- `3 l r`: jagah `l` se `r` wala block lo. Uske 1st folio ki lines jodo, 2nd ki ghatao, 3rd ki jodo, 4th ki ghatao, aise hi aage.

Jagah ka matlab hamesha **us waqt ki** row me jagah hai.

**Kind `3` ke har kaam ka hisaab batao.** Function `alternatingReadings(a, ops)` likho (Python aur C me: `alternating_readings`) jo saare hisaab kram se lautaye.
