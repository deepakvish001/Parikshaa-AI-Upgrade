Word ki aisi prefix lengths chuno, har ek agli ke andar nested, ki unka total price sabse bada ho.

Word `s` hai, length `n`. Length `L` ka **opening** uske pehle `L` letters hain. 1 se `n` tak har length ka price `v[L]` hai, jo negative ho sakta hai.

Lengths `L1 < L2 < ... < Lk` chuno, in niyamon ke saath:

- Aakhri length `n` hai: poora word hamesha chuna jaata hai.
- Har chhota opening agle wale ke **shuru me bhi aur ant me bhi** aata hai.
- Dono copies overlap nahi karni chahiye: `2 · Li ≤ L(i+1)`.

**Chuni hui lengths ka sabse bada total price lautao.**

Function `bestPrice(s, v)` likho (Python aur C me: `best_price`).
