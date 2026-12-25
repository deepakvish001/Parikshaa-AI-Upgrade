Ek university library me `n` students hain, roll number `1` se `n`. Student `i` par `fines[i]` rupaye fine hai.

Library committee ek **ceiling** `C` tay kar sakti hai, jo poore rupayon me hoti hai. Tab har student fine aur `C` me se chhoti rakam deta hai: student `i` `min(fines[i], C)` deta hai.

Committee bahut saare sawaal poochti hai. Har sawaal `(l, r, T)` sirf roll number `l` se `r` wale students ko dekhta hai: **sabse chhoti ceiling `C ≥ 0` kya hai jisse ye students milkar kam se kam `T` rupaye dein?** Agar bina kisi ceiling ke bhi wo `T` se kam dete hain, to jawab `-1` hai.

Sawaalon se koi fine badalta nahi.

Function `fineCeilings(fines, asks)` likho (Python aur C me: `fine_ceilings`) jo jawab order me lautaye.
