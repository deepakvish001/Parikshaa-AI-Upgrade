`n` students ke roll number `1` se `n` hain, aur student `i` par `fines[i]` rupaye fine hai. **Ceiling** `C` (poore rupayon me) ho to student `i` `min(fines[i], C)` deta hai. Har sawaal `(l, r, T)` sirf roll number `l` se `r` ko dekhta hai: **wo sabse chhoti ceiling `C ≥ 0` batao jisse ye students milkar kam se kam `T` rupaye dein.**

- Agar bina kisi ceiling ke bhi wo `T` se kam dete hain, to jawab `-1` hai.
- Sawaalon se koi fine badalta nahi.

Function `fineCeilings(fines, asks)` likho (Python aur C me: `fine_ceilings`) jo jawab order me lautaye.
