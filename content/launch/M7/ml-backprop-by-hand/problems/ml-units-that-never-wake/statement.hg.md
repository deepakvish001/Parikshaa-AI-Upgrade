Batch par ReLU layer ke kaunse units so rahe hain, kitne weights ko gradient nahi milta, aur har sone wala jaagne se kitna door hai, ye batao.

`X` `(n, d)`, `W` `(d, m)`, `b` `(m,)`:

$$Z = X W + b, \quad H = \max(0, Z)$$

Slope $Z > 0$ par 1, warna 0, theek 0 par bhi 0. `G` `(n, m)` `H` ke har cell ke liye loss ka gradient hai.

- Unit `j` **asleep** hai agar har row `r` par `H[r][j]` 0 ho.
- Row `r` weight `W[i][j]` ko share `X[r][i]` guna `Z[r][j]` ka slope guna `G[r][j]` bhejti hai. Weight **untouched** hai agar har row mein ye share 0 ho (non-zero shares jinka jod 0 ho wo untouched nahi). Layer ke untouched weights gino; biases nahi ginte.
- Sone wale unit ka **gap** wo sabse bada $a \ge 0$ hai jitna sirf uska bias badhaya ja sake aur wo tab bhi soya rahe.

**`sleep_report(X, W, b, G)` likho.** **Teen cheezein return karo:** sone wale units badhte kram mein (0 se), untouched weights ki ginti, aur sone walon ke gaps usi kram mein. Pehli aur aakhri lists ya 1-D arrays ho sakti hain, koi na soye to khaali.

Saare numbers 0.25 ke poore multiples hain, isliye `Z` ke jod aur guna exact hain.
