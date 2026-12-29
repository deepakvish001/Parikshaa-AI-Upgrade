`n` panels ko sabse kam moves me `1, 2, ..., n` ke kram me lao, aur moves ki list do.

- Deewar `n` panels ki row hai, numbers `1` se `n`, har ek ek baar; place `i` par panel `p_i` hai.
- **Move** **do hisse** chunti hai jo overlap nahi karte, places `a..b` aur `c..d` jahan `a ≤ b < c ≤ d`, aur **unhe aapas me badal deti hai**.
- Hisson ki lambai alag ho sakti hai. Hisse ke andar kram wahi rehta hai, aur beech ke panels beech me hi rehte hain.

Sabse kam moves wali koi bhi list chalegi.

Function `swapSections(p)` likho (Python aur C me: `swap_sections`). **Moves return karo, har ek `a, b, c, d`.** C me har move ke chaar numbers `moves` me likho aur moves ki ginti lautao.
