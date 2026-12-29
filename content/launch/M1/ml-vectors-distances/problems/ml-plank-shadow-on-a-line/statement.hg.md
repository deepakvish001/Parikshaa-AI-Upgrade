Har point (keel) ke liye line par sabse paas ka point aur uski doori nikaalo.

Line `start` se guzarti hai aur arrow `way` ki disha me **dono** taraf bina ant ke jaati hai:

$$f(t) = \text{start} + t \cdot \text{way}$$

Sabse paas wala point **foot** hai. Sabse kam doori wala $t$ ek chhote formula se milta hai, search ki zarurat nahi.

**`nails_to_line(nails, start, way)` likho.** `nails` ki shape `(n, d)` hai, har row ek keel; `start` aur `way` lambai `d` ke 1-D arrays hain. `way` ki **koi bhi lambai** ho sakti hai.

**Feet, shape `(n, d)`, aur distances, shape `(n,)`, return karo.**

- `way` me sirf zeros hon to line sirf point `start` hai, aur wahi har foot.
- Har doori keel se foot tak seedhi naapo: do lagbhag barabar lambaiyon ke squares ghatane me digits kho jaate hain.
- Inputs ko mat badalna; warna program `the inputs were changed` print karta hai aur jawab galat hai.

Aas paas ka program cases padhta hai aur results print karta hai.
