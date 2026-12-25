Ek architect ki deewar `n` panels ki ek row hai, numbers `1` se `n` tak, har number ek baar. Wo galat kram me khade hain: place `i` wala panel `p_i` hai.

Crane ek hi tarah ki **move** karti hai. Wo deewar ke **do hisse** chunti hai jo overlap nahi karte, places `a..b` aur places `c..d` jahan `a ≤ b < c ≤ d`, aur **unhe aapas me badal deti hai**. Dono hisson ki lambai alag ho sakti hai. Hisse ke andar panels ka kram wahi rehta hai, aur dono hisson ke beech ke panels beech me hi rehte hain.

**Kam se kam moves me panels ko `1, 2, ..., n` ke kram me lao, aur moves ki list do.** Sabse kam moves wali koi bhi list chalegi.

Function `swapSections(p)` likho (Python aur C me: `swap_sections`) jo moves lautaye, har ek `a, b, c, d` ke roop me. C me har move ke chaar numbers `moves` me likho aur moves ki ginti lautao.
