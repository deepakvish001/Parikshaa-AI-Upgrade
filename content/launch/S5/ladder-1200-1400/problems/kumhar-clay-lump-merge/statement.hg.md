Ek row me mitti ke `n` gole hain, aur gola `i` ka wazan `w[i]` gram hai. Ye step dohrao:

- **same** wazan wale do **padosi** gole dhoondo. Aise kai pair hon to **sabse left** wala lo;
- dono ko jod kar **double** wazan ka **ek** gola banao, usi jagah par.

Jab koi do padosi same wazan ke na rahein, ruk jao. **Kitne gole bache, aur left se right unke wazan print karo.**

Jaise `2 2 4 3 3 6 1` pehle `4 4 3 3 6 1`, phir `8 3 3 6 1`, phir `8 6 6 1`, phir `8 12 1` banta hai. Sabse left wala rule zaroori hai: `3 3 3` se `6 3` banta hai, `3 6` nahi.

`kneadAll(w)` function likho (Python aur C me: `knead_all`) jo aakhri row lautaaye. Juda hua gola `2^31` gram paar kar sakta hai.
