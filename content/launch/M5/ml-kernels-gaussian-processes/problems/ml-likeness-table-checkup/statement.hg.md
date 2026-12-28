Log ek mausam office ko likeness tables bhejte hain: `K[i][j]` batata hai ki stations `i` aur `j` kitne milte julte hain. Kuch tables achhe rule se bani hain, kuch ghar ke banaye rule se. Table tab **kaam ki** hai jab wo dot products ki table ho sakti ho: `K[i][j]` $= \phi_i \cdot \phi_j$ kinhi vectors $\phi_1, \ldots, \phi_n$ ke liye. Ye theek tab hota hai jab do baatein sach hon:

- table symmetric ho, $K = K^\top$;
- har vector $w$ ke liye $w^\top K w \ge 0$ ho, yaani uski sabse chhoti eigenvalue $\lambda_{\min}$ negative na ho.

Eigenvalue wo number $\lambda$ hai jiske liye $K v = \lambda v$ ho, kisi aise vector $v$ ke saath jo zero nahi hai. Tables rounded hain, isliye dono checks mein `tol` ki chhoot hai.

**`check_table(K, tol)` likho.** `K` ek `(n, n)` float array hai. In steps se ek word aur ek number return karo:

1. Gap yaani sabse bada $|K_{ij} - K_{ji}|$. Agar gap `tol` se **zyada** hai, to `"uneven"` aur gap return karo.
2. Warna bacha hua farq barabar baant do: $S = (K + K^\top) / 2$. $\lambda_{\min}$ yaani $S$ ki sabse chhoti eigenvalue. Agar $\lambda_{\min} < -tol$ hai, to `"negative"` aur $\lambda_{\min}$ return karo.
3. Warna `"valid"` aur $\lambda_{\min}$ return karo.

`K` ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
