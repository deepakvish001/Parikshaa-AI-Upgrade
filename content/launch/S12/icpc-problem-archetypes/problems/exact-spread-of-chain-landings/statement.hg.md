**Jin daanton par hit laga unke numbers ka variance exact nikalo, lowest terms wale fraction `p / q` ke roop me.**

- Sprocket me `m` daant hain, number `0` se `m-1`. `n` events hain, number `i = 0` se `n-1`.
- Event `i` daant number `(a * i + b) mod m` par lagta hai.
- Maano `x_0, ..., x_(n-1)` wo daant numbers hain, aur `mean` unka average hai. **Variance** saare `n` events par `(x_i - mean)^2` ka average hai.
- Jo daant baar baar aaye, wo har baar gina jata hai.
- `t` alag alag test runs hain.

Function `wearSpread(n, m, a, b)` likho (Python aur C me: `wear_spread`) jo `p` aur `q` lautaye.
