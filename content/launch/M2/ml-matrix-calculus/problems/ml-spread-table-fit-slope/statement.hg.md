Ek weather station har subah `d` readings likhta hai. Team ek aam subah ko do cheezon se batati hai: centre $\mu$ (har reading ke liye ek number) aur **spread table** $S$, shape `(d, d)`. $S_{ii}$ batata hai ki reading $i$ kitna badalti hai, aur $S_{ij}$ batata hai ki readings $i$ aur $j$ saath mein kaise badalti hain. $S$ symmetric aur positive definite hai, isliye iska inverse hota hai aur iska determinant $|S|$ 0 se bada hai.

`n` subahon $x_1, \dots, x_n$ ke liye **fit** bell shape wali density ke log ka average hai (log natural wala hai):

$$F(S) = -\frac{1}{2}\left( d \log(2\pi) + \log |S| + \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^\top S^{-1} (x_i - \mu) \right)$$

Bada $F$ matlab table subahon ko behtar batata hai. $S$ ko sudhaarne ke liye humein uske har cell ke liye $F$ ka slope chahiye.

**`fit_and_slope(X, mu, S)` likho.** `X` float array hai, shape `(n, d)`; `mu` ka shape `(d,)` hai aur `S` ka `(d, d)`. Do cheezein return karo:

- number $F(S)$;
- array `G`, shape `(d, d)`, jisme $G_{ij} = \partial F / \partial S_{ij}$. Yahan saare `d * d` cells alag alag variables hain: jab $S_{ij}$ hilta hai, tab $S_{ji}$ apni jagah rehta hai.

Centre diya hua `mu` hai, rows ka average nahi. `S` ke diagonal cells 0.000001 jitne chhote ya 100000 jitne bade ho sakte hain, `d` 100 tak, aur jawab tab bhi sahi hona chahiye. Inputs ko mat badalna.
