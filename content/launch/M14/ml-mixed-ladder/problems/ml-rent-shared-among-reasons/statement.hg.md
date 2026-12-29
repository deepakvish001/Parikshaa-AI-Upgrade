Kiraya base guna `n` multipliers hai. Flat ke kiraye aur aam kiraye ke gap ko `n` wajahon mein fair tareeke se baanto (Shapley values).

**`share_the_gap(base, usual, flats)` likho.** `usual` `n` numbers ka 1-D array, `flats` 2-D array `(f, n)`, har row ek flat.

$$\text{rent}(x) = \text{base} \cdot x_1 \cdot x_2 \cdots x_n$$

Gap $\text{rent}(x) - \text{rent}(\text{usual})$ hai. Baantne ke liye `n` wajahon ko kisi order mein lo: aam flat se shuru karke multiplier $j$ ko `usual[j]` se $x_j$ ek-ek karke badlo, aur us pal kiraye ka badlaav note karo. Wajah $j$ ka **share** saare $n!$ orders (har ek ek baar) par uske badlaav ka average hai.

**Shares ka `(f, n)` array return karo.** Ye negative ho sakte hain, aur har row ka jod us flat ka gap hai.

Jawab rounding tak exact hona chahiye, aur `n` 60 tak ho sakta hai. Koi multiplier `0` ho sakta hai, `usual` mein bhi. Inputs ko mat badalna.
