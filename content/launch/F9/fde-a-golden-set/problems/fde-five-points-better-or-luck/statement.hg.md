Nikalo ki kitne test sawaal chahiye taaki dikhe ki naya version itne point behtar hai, sirf kismat nahi.

Crop advice line ka funder aage ka paisa tab dega jab naya helper **paanch point** behtar ho. Line ke paas ek pilot hai: dono versions ne wahi thode se sawaal kiye.

**`enough(pilot, points)` likho.** `pilot` ki har row mein `kind`, `old` aur `new` hain; aakhri do `true` hain jab us version ne achha jawab diya. `points` wo badlaav hai jo dikhna chahiye, points mein.

`m` rows ki ginti ho, aur `d` badlaav hisse ke roop mein, yaani 5 point `0.05` hai. `n` sawaal kaafi hain jab itna bada asli badlaav 10 mein se lagbhag 8 baar pakda jaaye. Test karne ke do tareeke hain:

- `apart`: har version ko **apne alag** `n` sawaal milte hain. `p` ho `(good + 1) / (m + 2)`, jahan `good` un rows ki ginti hai jinmein `old` true hai. Sabse chhota poora `n` lo jismein `n * d * d ≥ 16 * p * (1 - p)`.
- `same`: dono versions **wahi** `n` sawaal karte hain. `s` ho `(differ + 1) / (m + 2)`, jahan `differ` un rows ki ginti hai jinmein `old` aur `new` barabar nahi hain. Sabse chhota poora `n` lo jismein `n * d * d ≥ 8 * s`.

**Dicts ki ek list return karo**: pehle kind `"all"` wala saari rows ke liye, phir har kind ke liye ek, alphabetical order mein, sirf us kind ki rows se. Har ek mein hain:

- `kind`;
- `have`: uska `m`;
- `apart` aur `same`: sawaalon ki dono gintiyan;
- `sees`: `1` se `100` tak ka sabse chhota poora point jiske liye `same` zyada se zyada `have` ho, ya `null` agar koi nahi.

Poore numbers mein kaam karo: rounding ki galti ek sawaal zyada maang sakti hai.
