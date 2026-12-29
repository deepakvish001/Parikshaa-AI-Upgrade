**`RateCard` class ko aise badlo ki uske slab badle ja saken, aur fee, chhapi hui table aur weight ka sawaal hamesha ek hi baat kahen.**

Parcel counter weight ke hisaab se paise leta hai. Aaj wahi slab `fee` mein likhe hain, phir `table` mein aur phir `heaviest` mein.

Slab `(upto, fee)` har us parcel ke `fee` rupaye leta hai jo zyada se zyada `upto` gram ka hai aur agle chhote `upto` se bhaari hai. Sabse halka slab 1 gram se shuru hota hai.

- `RateCard()` teen slab ke saath shuru hota hai: `(500, 40)`, `(1000, 70)` aur `(2000, 120)`.
- `setSlab(upto, fee)` naya hai. Wo slab jodta hai. Agar is `upto` ka slab hai, to use nayi fee milti hai.
- `dropSlab(upto)` naya hai. Wo is `upto` ka slab hatata hai aur true return karta hai, ya false agar aisa slab nahi hai. Uske weight ab agle bhaari slab ke hain, agar wo hai.
- `fee(weight)` fee return karta hai, ya `-1` jab parcel har slab se bhaari ho.
- `table()` texts ki list deta hai, sabse halka pehle, har ek `from-upto:fee`, jaise `1-500:40`. **Saath wale slab jinki fee ek hai, ek hi row bante hain.**
- `heaviest(money)` sabse bada weight deta hai jiski fee zyada se zyada `money` hai, ya `0` jab koi na ho. Bhaari slab halke se sasta bhi ho sakta hai.

`table()` har baar nayi list deta hai. Tumhari class ke aas paas ka program mili hui list ko khaali kar deta hai, aur card ko iska pata nahi chalna chahiye. Wo ek saath kai card bhi rakhta hai, aur har card ke apne slab hain.

Python mein methods ke naam `set_slab` aur `drop_slab` hain.
