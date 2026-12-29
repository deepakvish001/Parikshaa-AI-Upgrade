**Board par ek wagon jodo, phir wo slot batao jahan wo rukta hai aur uske baad ka board.**

- Board me slots `1, 2, 3, ...` hain, har ek me ek wagon ka due time. Slot `i` ke upar wala slot `i / 2` (neeche round) hai.
- Abhi koi wagon apne upar wale slot ke wagon se pehle due nahi hai.
- Due time `x` wala naya wagon slot `n + 1` me likha jaata hai.
- Jab tak wo upar wale wagon se **strictly pehle** due hai, dono slot badal lete hain.

`addWagon(board, x)` likho (Python aur C me: `add_wagon`) jo wagon jode aur uska slot lautaye.
