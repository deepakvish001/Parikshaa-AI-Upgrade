**Pole designs ke har pair ke liye pata karo ki bead-cutting game kaun jeetta hai, aur har kism ke pairs gino.**

Design `0` khaali pole hai. `1` se `n` tak har design `i` ek pehle wala design `p_i` hai jiske **upar ek aur bead** hai, rang `c_i` (red ya blue).

Game me do **alag design numbers** `i < j` ka ek ek pole hota hai. Rani aur Bittu baari baari khelte hain. Rani kisi bhi pole ka ek **red** bead chunti hai aur use uske upar ke saare beads ke saath hata deti hai. Bittu yahi **blue** bead ke saath karta hai. Jiske paas apne rang ka bead nahi, wo haarta hai. Dono sabse achha khelte hain.

`n(n-1)/2` pairs me se har ek inme se ek hota hai:

- Rani jeetti hai, chahe koi bhi shuru kare.
- Jo shuru karta hai wo haarta hai.
- Bittu jeetta hai, chahe koi bhi shuru kare.

(Aisa kabhi nahi ki dono cases me shuru karne wala jeete.)

`polePairs(n, parent, colour)` likho (Python aur C me: `pole_pairs`) jo teeno ginti lautaye.
