Place search teen stages mein rank karta hai. Chuno ki har stage se kitne places aage jaayein, taaki time budget ke andar recall sabse achhi ho.

1. **cheap** score saare `n` places ka pata hai (ginti 0 se). Sabse upar ke `a` rakho.
2. **middle** model in `a` ko score karta hai. Sabse upar ke `b` rakho.
3. **heavy** model in `b` ko score karta hai. Sabse upar ke `show` dikhao.

Har stage mein sirf uska apna score chalta hai; barabar score: chhota place number behtar. Ek search `base + mid_cost * a + heavy_cost * b` microseconds leti hai, zyada se zyada `budget`.

`q` purani searches hain jinka sahi place pata hai. Diye `a` aur `b` ke liye **recall** un searches ka hissa hai jinka sahi place aakhir mein dikhta hai.

**`best_sieves(cheap, middle, heavy, right, firsts, seconds, show, base, mid_cost, heavy_cost, budget)` likho.** Score arrays ka shape `(q, n)` hai, `right` ki length `q`. `firsts` mein `a` ki allowed values hain, `seconds` mein `b` ki, dono badhte order mein. Pair possible hai jab `show ≤ b ≤ a` ho aur uska time budget mein ho.

Sabse zyada recall wale possible pair ke **`a`, `b`, recall aur time return karo**. Recall same ho: kam time, phir chhota `a`. Koi pair possible na ho to `0, 0, 0.0, 0` return karo. Inputs ko mat badalna.
