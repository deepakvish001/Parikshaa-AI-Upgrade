Ek kiraye wala app multipliers se kaam karta hai. Har flat ke `n` multipliers hain (lift, floor, metro ki doori, umar wagairah), aur uska kiraya base rate guna ye sab hai:

$$\text{rent}(x) = \text{base} \cdot x_1 \cdot x_2 \cdots x_n$$

Sheher ke aam flat ke multipliers `usual` hain. Jab koi flat aam flat se mehnga ya sasta ho, to kirayedaar poochta hai kyun, aur app ko farq $\text{rent}(x) - \text{rent}(\text{usual})$ ko `n` wajahon mein baantna hai.

Insaaf ka tareeka: `n` wajahon ko parchiyon par likho aur ek ek karke nikaalo. Aam flat se shuru karo; jab parchi $j$ nikle, multiplier $j$ ko `usual[j]` se $x_j$ karo aur likho ki us pal kiraya kitna badla. Wajah $j$ ka **share** is badlaav ka average hai, parchiyon ke saare $n!$ orders par, har order ek baar ginkar.

**`share_the_gap(base, usual, flats)` likho.** `usual` `n` numbers ka 1-D array hai aur `flats` 2-D array hai jiska shape `(f, n)` hai, har row ek flat. Shape `(f, n)` ka array return karo jisme har flat ke liye har wajah ka share ho. Shares negative ho sakte hain, aur har row mein unka jod us flat ka farq hai.

Jawab rounding tak bilkul sahi hona chahiye, chahe `n` 60 ho. Multiplier `0` ho sakta hai, `usual` mein bhi. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
