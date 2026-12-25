Ek sadak par `n` kumhaar rehte hain, sadak ke shuru se `1` se `n` tak numbered. Kumhaar `i` ki bhatti ki chimney ki height `h_i` hai. Ek naya glaze nuskha sirf kumhaar `1` ko aata hai, aur use sab tak pahunchana hai.

Kumhaar `i > 1` ye nuskha kisi ek pehle wale kumhaar `j < i` se seekhta hai. Ye tabhi ho sakta hai jab ghar `i` se chimney `j` dikhti ho: **`j` aur `i` ke beech ki har chimney, chimney `j` se strictly chhoti ho**.

Kumhaar `j` har lesson ke `s_j` rupaye leta hai, aur kumhaar `i` ko `t_i` lessons chahiye. To is step ka kharch `s_j · t_i` rupaye hai. Kumhaar `i` ka total kharch teacher `j` ka total kharch aur ye step jodkar banta hai. Kumhaar `1` ka total kharch `0` hai.

**Har kumhaar ke liye sabse kam possible total kharch batao.**

Function `lessonCosts(h, s, t)` likho (Python aur C me: `lesson_costs`) jo `n` kharche lautaye.
