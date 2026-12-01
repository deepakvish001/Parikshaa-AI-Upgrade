Rampur gaon ki sarkari ration dukaan par log apne ration cards ke saath ek line me khade hote hain. Dukaandaar, Gupta ji, counter par khade insaan ko serve karte hain, ek baar me ek. Din me teen cheezein ho sakti hain:

- `join v`: card `v` wala ek insaan aata hai aur line ke **end par** khada hota hai.
- `vip v`: koi buzurg ya divyang insaan, card `v`, seedha line ke **aage** le jaaya jaata hai, sabse pehle.
- `serve`: Gupta ji aage wale insaan ko serve karte hain, jo line chhod deta hai. Agar line me koi nahi hai, to kuch nahi hota.

**Har `serve` ke liye serve hue insaan ka card number print karo, ya `empty` agar line khaali thi. Har din ke end me line ko counter se end tak print karo, ya `empty`.** Har din khaali line se shuru hota hai.

Line ko ek singly linked list ki tarah rakho jiska ek `head` (counter wala insaan) aur ek `tail` (aakhri insaan) hai. Teen functions likho: `join(v)`, `vip(v)` aur `serve()`, har ek apna kaam O(1) me kare. `head` aur `tail` functions tak kaise pahunchte hain ye language par nirbhar hai; starter code ye dikhata hai.

Tum pointers ya references se asli nodes bana sakte ho, ya nodes ko arrays me rakh sakte ho (ek array pool): node `i` ka card number `val[i]` hai aur agla node `nxt[i]`, aur node `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Din ke beech me line khaali ho sakti hai aur phir se bhar sakti hai. Jab aakhri insaan serve hota hai, to `head` aur `tail` **dono** null hone chahiye. Aur jab koi khaali line me aata hai, `join` se ya `vip` se, to wo insaan head **aur** tail dono hai.
