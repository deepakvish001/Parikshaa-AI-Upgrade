Ek bicycle factory ki test bench ek sprocket ghumati hai jisme `m` daant hain, number `0` se `m-1`. Wo `n` events record karti hai, number `i = 0` se `n-1`. Event `i` daant number `(a * i + b) mod m` par lagta hai.

Engineer jaanna chahta hai ki ye hits kitne phaile hue hain. Maano `x_0, ..., x_(n-1)` wo daant numbers hain jin par hit laga, aur `mean` unka average hai. **Variance** saare `n` events par `(x_i - mean)^2` ka average hai.

**Variance exact nikalo**, lowest terms wale fraction `p / q` ke roop me. Jo daant baar baar aaye, wo har baar gina jata hai. `t` alag alag test runs hain.

Function `wearSpread(n, m, a, b)` likho (Python aur C me: `wear_spread`) jo `p` aur `q` lautaye.
