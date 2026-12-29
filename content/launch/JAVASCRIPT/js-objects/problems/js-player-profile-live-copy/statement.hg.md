**Function `cloneProfile(value)` likho.** Wo plain object ya array, jaise player ki profile, ki deep copy lautata hai:
- copy ke andar koi object ya array original ke saath share nahi hota;
- `get` ya `set` se bani property copy mein bhi getter ya setter rehti hai, aur copy par hi kaam karti hai;
- keys apna order rakhti hain.

Player ki kuch properties **computed** hain: `total` aur `best` list `innings` par getters hain, aur `label` getter aur setter dono hai.

Function ke aas paas ka program likha hua hai. Wo pehla player banata hai, players copy karta hai, unhe badalta hai aur print karta hai.
