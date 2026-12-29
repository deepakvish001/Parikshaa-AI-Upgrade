Tumhe sleeper coach ke `q` berth numbers milte hain. Har ek ka type aur uske theek saamne wali berth nikaalo.

Coach me **72 berths** hain, 1 se 72 tak, **9 blocks** me, har block me 8: 1 se 8, phir 9 se 16, aise aage. Har block ke andar types hamesha is order me hain:

`LB, MB, UB, LB, MB, UB, SL, SU`

(lower, middle, upper, lower, middle, upper, side lower, side upper). To berth 1 `LB` hai, berth 7 `SL` hai, berth 9 phir se `LB` hai.

Do berths ek doosre ke **saamne** sirf usi block ke andar hoti hain, block me apni jagah se: 1st 4th ke saamne, 2nd 5th ke saamne, 3rd 6th ke saamne, aur 7th 8th ke saamne. To berth 1 berth 4 ke saamne hai, aur berth 12 (block 9 se 16 ki 4th) berth 9 ke saamne hai.

Tumhe `q` berth numbers milte hain. **Har ek ke liye uska type aur saamne wali berth ka number print karo.**

Isse do functions se likho:

- `berthType(b)` berth `b` ka type lautata hai;
- `facingBerth(b)` saamne wali berth ka number lautata hai.

Arrays `TYPES` aur `PARTNER` starter me pehle se hain: `TYPES[p]` block ke box `p` wali berth ka type hai, aur `PARTNER[p]` wo box hai jo box `p` ke saamne hai, boxes 0 se gine hue. Ek hi berth ek se zyada baar poochhi ja sakti hai; har baar jawab do.
