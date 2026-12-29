Ek sadak par `n` kumhaar rehte hain, `1` se `n` tak numbered. Ek glaze nuskha sirf kumhaar `1` ko aata hai aur sab tak pahunchana hai. **Har kumhaar ke liye sabse kam possible total kharch batao.**

- Kumhaar `i` ki chimney ki height `h_i` hai.
- Kumhaar `i > 1` kisi ek pehle wale kumhaar `j < i` se seekhta hai, tabhi jab ghar `i` se chimney `j` dikhti ho: **`j` aur `i` ke beech ki har chimney, chimney `j` se strictly chhoti ho**.
- Kumhaar `j` har lesson ke `s_j` rupaye leta hai, aur kumhaar `i` ko `t_i` lessons chahiye, to is step ka kharch `s_j · t_i` rupaye hai.
- Kumhaar `i` ka total kharch teacher `j` ka total kharch aur ye step jodkar banta hai.
- Kumhaar `1` ka total kharch `0` hai.

Function `lessonCosts(h, s, t)` likho (Python aur C me: `lesson_costs`) jo `n` kharche lautaye.
