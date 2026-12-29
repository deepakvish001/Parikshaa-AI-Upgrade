Least squares solve karo jab kuch columns sirf doosre columns ki baat dohraate hain, isliye kai weight vectors barabar achhe hain.

`X` $n$ rows aur $d$ columns ki table hai, $y$ targets aur $w$ har column ka ek weight. $Xw$ predictions hain. Numbers ki list $v$ ki length $\|v\|$ uske squares ke jod ka square root hai. Koi starting weight nahi. **Best** weight vector squared misses ka jod $\|y - Xw\|^2$ sabse chhota karta hai.

**`smallest_weights(X, y)` likho.** `X` ka shape `(n, d)` aur `y` ka `(n,)` hai. **Teen cheezein return karo:**

- `X` ka **rank**: kitne columns sach mein chahiye, jinse baaki sab ban sakein. Ise `X` ke singular values se nikaalo: wo gino jo sabse bade ke $10^{-9}$ guna se upar hain. Zeros ki table ka rank 0;
- saare best weight vectors mein **sabse chhoti length** $\|w\|$ wala. Aisa theek ek hi hota hai;
- `d` lambai ka array: 1 jahan column ka weight **har best vector mein same** hai, 0 jahan badal sakta hai. Zeros wale column ko 0, kyunki us par koi bhi weight chalta hai.

`n`, `d` se chhota ho sakta hai. Inputs mat badalna.
