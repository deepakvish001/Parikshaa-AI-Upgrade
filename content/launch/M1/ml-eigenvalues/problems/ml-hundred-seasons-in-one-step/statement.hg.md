Ek tailoring street par `n` tarah ke kapde silte hain. Table `A` batati hai ki orders naye orders kaise laate hain: is season mein kind `j` ka ek order agle season mein kind `i` ke `A[i][j]` orders laata hai. Negative number ka matlab hai ki kind `j`, kind `i` ke orders kam karta hai. List `x` mein season 0 ke orders hain, isliye `k` seasons ke baad street ke paas hote hain

$$x_k = A^k x$$

Bade `k` par ye numbers float ke liye bahut bade, ya bahut chhote, ho jaate hain. Isliye street ko do cheezein chahiye: season kitna bada hai, natural log mein, aur uski shape.

$$s_k = \ln \max_i |x_k[i]| \qquad y_k = \frac{x_k}{\max_i |x_k[i]|}$$

**`far_seasons(A, x, ks)` likho.** `A` ek `(n, n)` float array hai, `x` mein `n` numbers hain aur `ks` integer array hai jisme `q` season numbers hain. Do arrays return karo: `q` values $s_k$, aur ek `(q, n)` table jiski rows shapes $y_k$ hain. $y_k$ ke signs wahi hain jo $x_k$ ke hain.

Tests ka vaada: `A` ke `n` alag alag real eigenvalues hain, unmein se ek size mein sabse bada hai aur baaki sab ki size uski zyada se zyada 0.9 guna hai, aur `x` ka saaf hissa uske eigenvector ki taraf hai. `A` ka symmetric hona zaroori nahi. Eigenvalue negative ya 0 ho sakta hai, aur `k` bhi 0 ho sakta hai.
