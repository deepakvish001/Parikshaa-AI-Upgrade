Heating aur fan changes ke saath, range ka sabse ooncha temperature batao.

`n` transformers ek line me hain. Transformer `i` temperature `temp[i]` se shuru hota hai, fan setting `fan[i]` par, jo `0`, `1` ya `2` hai. Load uthate hue uska temperature har ghante `rate[s]` se badalta hai, `s` uski abhi ki setting. Rate positive, zero ya negative ho sakta hai.

`q` operations hain, kram se:

- `1 l r h`: `l` se `r` ka har transformer `h` ghante load uthata hai, har ek apni setting ke rate ka `h` guna badalta hai.
- `2 l r s`: `l` se `r` ke saare fans `s` par set karo. Temperature nahi badalta.
- `3 l r`: `l` se `r` ka sabse ooncha temperature batao.

**Type 3 ke har operation ka jawab do.** Temperature ki koi lower ya upper limit nahi.

Function `hottest(n, rate, temp, fan, ops)` likho jo jawab kram se lautaye. Har operation list `[type, l, r, x]` hai, `x` `h` ya `s`, aur type 3 ke liye `0`.
