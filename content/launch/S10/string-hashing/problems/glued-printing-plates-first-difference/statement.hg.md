1 se `m` tak numbered `m` plates hain, har ek par ek text hai.

- **Cast** plate par ek diya hua word hota hai.
- **Glued** plate do pehle wali plates `a` aur `b` se banti hai: uska text `a` ke text ke baad `b` ka text hai (`a` aur `b` ek hi plate bhi ho sakti hai).

Koi plate khatam nahi hoti, aur texts bahut lambe ho sakte hain.

**Har sawaal `x y` ke liye wo pehli position batao jahan plates `x` aur `y` ke texts alag hain.**

- Positions 1 se shuru hoti hain.
- Agar ek text doosre ki chhoti shuruaat hai, to jawab chhoti length plus 1 hai.
- Dono texts same hon to jawab 0 hai.

Function `firstDifferences(plates, asks)` likho (Python me: `first_differences`; C me: `first_differences(m, word, a, b, q, x, y, out)`) jo saare sawaalon ke jawab de.
