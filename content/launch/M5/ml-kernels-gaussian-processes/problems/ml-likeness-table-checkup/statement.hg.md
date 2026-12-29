Check karo ki likeness table `K`, jahan `K[i][j]` batata hai stations `i` aur `j` kitne ek jaise hain, dot products ki table ho sakti hai: `K[i][j]` $= \phi_i \cdot \phi_j$ kuch vectors $\phi_1, \ldots, \phi_n$ ke liye. Ye theek tab hota hai jab:

- table symmetric ho, $K = K^\top$;
- har vector $w$ ke liye $w^\top K w \ge 0$ ho, yaani sabse chhota eigenvalue $\lambda_{\min}$ negative na ho.

Eigenvalue wo number $\lambda$ hai jiske liye kisi non-zero vector $v$ par $K v = \lambda v$. Tables rounded hain, isliye dono checks mein tolerance `tol` hai.

**`check_table(K, tol)` likho.** `K` `(n, n)` float array hai. **Ek word aur ek number return karo:**

1. Gap sabse bada $|K_{ij} - K_{ji}|$ hai. Gap `tol` se **zyada** ho to `"uneven"` aur gap return karo.
2. Warna bacha farak barabar karo: $S = (K + K^\top) / 2$. $\lambda_{\min}$ $S$ ka sabse chhota eigenvalue hai. $\lambda_{\min} < -tol$ ho to `"negative"` aur $\lambda_{\min}$ return karo.
3. Warna `"valid"` aur $\lambda_{\min}$ return karo.

`K` mat badalna.
