`n` positions ke baare me `m` linear clues diye hain; batao ek solution hai, koi nahi ya kai.

Position positive ya negative ho sakti hai. Clue $i$ kehta hai

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

jahan $x_j$ position $j$ hai aur clue ke saare numbers poore hain. Clues repeat ho sakte hain ya ek doosre ke khilaaf ho sakte hain.

**`read_the_slip(A, b)` likho.** `A` `m × n` integer array hai aur `b` lambai `m` ka 1-D integer array.

**Ek pair return karo:**

- `("one", x)` jab theek ek set of positions har clue par baithta ho; `x` lambai `n` ka 1-D float array hai;
- `("none", None)` jab koi set har clue par na baithe;
- `("many", f)` jab ek se zyada set baithte hon. `f` un positions ki ginti hai jo tum aazadi se chun sakte ho; uske baad baaki sab fix ho jaati hain.

Positions fractions ho sakti hain. Kisi clue me left side par sirf zeros ho sakte hain. `m` `n` se chhota, barabar ya bada ho sakta hai. Ready NumPy calls allowed hain. Inputs ko mat badalna.

Floats ke saath `0.0000001` tak size wali value ko 0 maano. Hamesha sabse bade available number se divide karo to koi test is line ke paas nahi aata.
