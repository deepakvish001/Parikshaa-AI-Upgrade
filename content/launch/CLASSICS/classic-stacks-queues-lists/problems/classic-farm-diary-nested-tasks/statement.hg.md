**Multilevel linked list ke work codes ek order me lautao: pehle entry, phir uski poori side list (andar ki saari side lists ke saath), aur uske baad hi agli entry.**

Har entry `i` me work code `val[i]`, **usi list** ki agli entry ka link `after[i]`, aur apni **side list** ki pehli entry ka link `side[i]` hai. Link `0` ka matlab wahan kuch nahi. Main list entry `1` se shuru hoti hai.

Function `flattenDiary(n, val, after, side)` likho (Python aur C me: `flatten_diary`).
