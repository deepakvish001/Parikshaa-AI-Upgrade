`A` ke Cholesky factor par diye weights se weighted sum aur `A` ke respect me uska symmetric gradient lautao.

$A$ symmetric positive definite hai, `(n, n)`, aur

$$A = L L^\top$$

jahan $L$ lower triangular hai (diagonal ke upar 0) aur diagonal positive (aisa theek ek $L$). Value hai

$$f(A) = \sum_{i \ge j} W_{ij} \, L_{ij}$$

Sirf `W` ke diagonal aur neeche wale cells gine jaate hain; upar wale ignore karo.

$A$ ko symmetric rehna hai, to wo sirf symmetric $D$ se hilta hai. Slope wo ek **symmetric** $S$ hai jiske liye

$$f(A + \epsilon D) = f(A) + \epsilon \sum_{i,j} S_{ij} D_{ij} + (\text{terms with } \epsilon^2 \text{ and higher})$$

har symmetric $D$ par. Jod saare `n * n` cells par hai, to off-diagonal cell aur uska mirror apne saanjhe asar ka aadha aadha lete hain.

**`value_and_slope(A, W)` likho.** **Number $f(A)$ aur shape `(n, n)` ka float array $S$ return karo.** Inputs ko mat badalna.

`n` 200 tak jaata hai: $A$ ko hilane ke 20100 tareeke hain, to har ek ke liye $L$ dobara banana bahut dheema hai. NumPy available hai, SciPy nahi.
