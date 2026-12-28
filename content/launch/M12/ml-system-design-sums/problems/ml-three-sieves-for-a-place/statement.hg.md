Rider "station gate 2" type karta hai aur cab app ko turant sahi jagah dikhani hai. Sabse achha model har jagah ko dekhne ke liye bahut dheema hai, isliye search mein teen chhalniyan hain:

1. **Cheap** score saari `n` jagahon ka pata hai. Sabse zyada cheap score wali `a` jagah rakho.
2. **Middle** model in `a` jagahon ko score deta hai. Sabse zyada middle score wali `b` rakho.
3. **Heavy** model in `b` jagahon ko score deta hai. Sabse zyada heavy score wali `show` dikhao.

Har chhalni mein sirf uska apna score ginta hai, aur barabar scores mein chhota place number behtar hai. Jagahon ki ginti 0 se hai.

Ek search `base + mid_cost * a + heavy_cost * b` microseconds leti hai aur `budget` se zyada nahi le sakti.

Team ke paas `q` purani searches hain aur har ek ki sahi jagah pata hai. Diye gaye `a` aur `b` ke liye **recall** un searches ka hissa hai jinki sahi jagah ant mein dikhti hai.

**`best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget)` likho.** Teeno score arrays ka shape `(q, n)` hai, `right` ki lambai `q`. `firsts` mein `a` ki allowed values hain aur `seconds` mein `b` ki, dono badhte kram mein. Jodi tab possible hai jab `show ≤ b ≤ a` ho aur uska time budget mein aaye. Sabse zyada recall wali possible jodi ka `a`, `b`, recall aur time return karo. Barabar recall mein kam time wali lo, phir chhote `a` wali. Koi jodi possible na ho to `0, 0, 0.0, 0` return karo. Inputs ko mat badalna.
