Ek cricket academy har player ko ek object mein rakhti hai. Uski kuch properties **computed** hain: `total` aur `best` list `innings` par getters hain, aur `label` getter aur setter dono hai. Coach badlav try karne ke liye profile copy karta hai, aur copy ek alag player honi chahiye.

**Function `cloneProfile(value)` likho.** Wo plain object ya array ki deep copy lautata hai:
- copy ke andar koi object ya array original ke saath share nahi hota;
- `get` ya `set` se bani property copy mein bhi getter ya setter rehti hai, aur copy par hi kaam karti hai;
- keys apna order rakhti hain.

Function ke aas paas ka program likha hua hai. Wo pehla player banata hai, players copy karta hai, unhe badalta hai aur print karta hai.
