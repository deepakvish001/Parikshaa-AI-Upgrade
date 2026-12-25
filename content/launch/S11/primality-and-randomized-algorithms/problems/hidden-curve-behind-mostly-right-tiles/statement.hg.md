Ek tile maker lambi deewar ki har tile par ek number likhta hai. Use ek simple rule chahiye tha: position `x` wali tile par `(a·x² + b·x + c) mod P` ho, jahan `P = 1000000007` aur `a`, `b`, `c` `0` se `P - 1` tak ke poore numbers hain.

Layers laaparvah the. Tum alag-alag positions ki `n` tiles padhte ho, aur kuch numbers galat hain. Itna pakka hai: **`n` me se kam se kam `floor(n / 2) + 2` tiles rule follow karti hain.** Galat tiles kuch bhi ho sakti hain. Wo isi tarah ka koi doosra rule bhi follow kar sakti hain, aur list me kahin bhi ho sakti hain.

**`a`, `b` aur `c` nikalo.** Itni tiles par sirf ek hi triple fit hota hai.

Function `findRule(points)` likho (Python aur C me: `find_rule`).
