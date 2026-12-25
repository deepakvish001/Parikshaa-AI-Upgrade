Ek substation me ek line me `n` transformers hain. Transformer `i` ka shuruati temperature `temp[i]` hai, aur uska cooling fan setting `fan[i]` par hai, jo `0`, `1` ya `2` hoti hai.

Jab transformer par load hota hai, to uska temperature har ghante `rate[s]` se badalta hai, jahan `s` us waqt ki fan setting hai. Rate positive (garam hota hai), zero ya negative (thanda hota hai) ho sakta hai.

Phir `q` operations isi kram me hote hain:

- `1 l r h`: `l` se `r` tak har transformer `h` ghante load uthata hai. Har ek apni setting ke rate ka `h` guna badalta hai.
- `2 l r s`: `l` se `r` tak har transformer ka fan setting `s` par karo. Temperature nahi badalta.
- `3 l r`: `l` se `r` tak ke transformers me sabse bada temperature batao.

**Type 3 ke har operation ka jawab do.** Temperature ki na koi niche ki had hai na upar ki.

Function `hottest(n, rate, temp, fan, ops)` likho jo jawab kram se lautaye. Har operation ek list `[type, l, r, x]` hai, jahan `x` ka matlab `h` ya `s` hai, aur type 3 me `0`.
