Tolerance ke andar right angle par jo row pairs hain unhe gino.

Rows $a$ aur $b$ theek right angle par hote hain jab $a \cdot b = 0$. Recorded numbers itne saaf nahi hote, isliye pair pass hota hai jab

$$|a \cdot b| \le \text{tol} \cdot \|a\| \cdot \|b\|$$

Yahan $\|a\|$ row ki lambai hai, squares ke jod ka root. Ek row doosri se das lakh guna loud ho sakti hai; isse jawab nahi badalna chahiye.

**`quiet_pairs(rows, tol)` likho.** `rows` shape `(n, d)` ka float array hai.

**Alag rows ke kitne pairs pass hote hain, return karo.** Har pair **ek baar** gino. Sirf zeros wali row ki koi disha nahi, to wo **kisi** pair me nahi. `rows` ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
