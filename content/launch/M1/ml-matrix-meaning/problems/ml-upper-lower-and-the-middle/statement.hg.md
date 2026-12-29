Square table ka type batao aur uski diagonal ka product do.

`A` `n × n` hai. **Middle** wo jagah hain jahan row number aur column number barabar hain. Is list ka **pehla** fit hone wala naam do:

- `identity`: har middle number 1 aur baaki sab 0
- `diagonal`: middle ke bahar sab 0
- `upper`: middle ke neeche sab 0
- `lower`: middle ke upar sab 0
- `none`: upar wala koi fit nahi

Number 0 maana jaata hai jab 0 se $10^{-9}$ tak door ho, aur 1 jab 1 se $10^{-9}$ tak door ho.

Pehle chaar naamon ke liye ye bhi do

$$\text{size} = A_{11} \cdot A_{22} \cdot \ldots \cdot A_{nn}$$

yaani table area ya volume ko kitne guna karti hai (minus matlab palat bhi gaya).

**`board_shape(A)` likho.** `A` `(n, n)` float array hai.

**Naam aur size return karo.** `none` ke liye size `0.0` hai. `A` ko mat badalna.
