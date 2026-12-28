Kai models aise random numbers banate hain jo saath mein hilte hain. Wo ek symmetric positive definite table $A$ rakhte hain, shape `(n, n)`, aur use aise todte hain

$$A = L L^\top$$

jahan $L$ lower triangular hai (diagonal ke upar 0) aur uska diagonal 0 se bada hai. Aisa $L$ theek ek hi hota hai. Model ka baaki hissa $L$ ko use karta hai, aur batata hai ki $L$ ka har cell uske liye kitna zaroori hai: ek table $W$. Isliye jis value par hamari nazar hai wo hai

$$f(A) = \sum_{i \ge j} W_{ij} \, L_{ij}$$

`W` ke sirf wo cells gine jaate hain jo diagonal par ya uske neeche hain. Uske upar wale cells mein pichhle step ka bacha hua maal hai: unhe chhod do.

Ab humein khud table $A$ ke liye $f$ ka slope chahiye. $A$ ko symmetric rehna hai, isliye wo sirf symmetric tables $D$ se hil sakti hai. Slope wo ek **symmetric** table $S$ hai jiske liye

$$f(A + \epsilon D) = f(A) + \epsilon \sum_{i,j} S_{ij} D_{ij} + (\text{terms with } \epsilon^2 \text{ and higher})$$

har symmetric $D$ ke liye sahi ho. Sum saare `n * n` cells par chalta hai, isliye diagonal se hata hua cell aur uska mirror cell apne saajhe asar ka aadha aadha rakhte hain.

**`value_and_slope(A, W)` likho.** Number $f(A)$ aur table $S$ return karo, jo `(n, n)` shape ka float array hai. Inputs ko mat badalna. `n` 150 tak jaata hai: $A$ ko hilane ke 11325 tareeke hain, isliye har ek ke liye $L$ dobara banana bahut dheema hai. NumPy hai, SciPy nahi.
