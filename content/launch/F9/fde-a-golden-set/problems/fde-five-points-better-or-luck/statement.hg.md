Crop advice line ka funder agle saal ka paisa tab dega jab naya helper **paanch point** behtar ho, jaise 80 percent ki jagah 85. Meera ke paas 40 test sawaal hain. 40 sawaalon par do kismat wale jawab hi paanch point hote hain. Use kitne sawaal chahiye?

Uske paas ek pilot hai: dono versions ne wahi sawaal kiye. **`enough(pilot, points)` likho.** `pilot` ki har row mein `kind`, `old` aur `new` hain; aakhri do `true` hain jab us version ne achha jawab diya. `points` wo badlaav hai jo dikhna chahiye, points mein.

`m` rows ki ginti ho, aur `d` badlaav hisse ke roop mein, yaani 5 point `0.05` hai. Ek aam rule of thumb kehta hai ki `n` sawaal kaafi hain jab itna bada asli badlaav 10 mein se lagbhag 8 baar pakda jaaye. Test karne ke do tareeke hain:

- `apart`: har version ko **apne alag** `n` sawaal milte hain. Kismat do baar aati hai. `p` ho `(good + 1) / (m + 2)`, jahan `good` un rows ki ginti hai jinmein `old` true hai. Kaafi wo sabse chhota poora `n` hai jismein `n * d * d ≥ 16 * p * (1 - p)`.
- `same`: dono versions **wahi** `n` sawaal karte hain. Sirf wo sawaal kismat laate hain jin par dono alag hain. `s` ho `(differ + 1) / (m + 2)`, jahan `differ` un rows ki ginti hai jinmein `old` aur `new` barabar nahi hain. Kaafi wo sabse chhota poora `n` hai jismein `n * d * d ≥ 8 * s`.

`+ 1` aur `+ 2` isliye hain ki chhote pilot mein ek bhi failure na hona ye saabit nahi karta ki failure hote hi nahi.

Dicts ki ek list lautao: pehle kind `"all"` wala saari rows ke liye, phir har kind ke liye ek, alphabetical order mein, sirf us kind ki rows se nikala hua. Har ek mein `kind`, `have` (uska `m`), `apart`, `same`, aur `sees` hain: `1` se `100` tak ka sabse chhota poora point jiske liye `same` zyada se zyada `have` ho, ya `null` agar koi nahi.

Poore numbers mein kaam karo: computer ki rounding ki galti ek sawaal zyada maang sakti hai.
