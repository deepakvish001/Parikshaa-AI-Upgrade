Ek layer rows ke page ko weights ke page se multiply karti hai aur bias ki ek row jodti hai: $Y = AB + c$. Hamare engine ka `+` taiyaar hai. Product tumhe likhna hai.

Engine ke jo hisse yahan lagte hain:

- `Sheet(value, parents, push)` ek array `value` aur usi shape ka array `slope` rakhti hai. `parents` wo sheets hain jinse ye bani.
- `push` bina argument ka function hai. Jab ye call hota hai tab nayi sheet ka slope final hota hai, aur ye har parent ka hissa uske `slope` mein **jodta** hai.
- `settle(seed)` aakhri sheet par `seed` ko slope ki tarah rakhta hai aur har `push` ko call karta hai, aakhri sheet pehle.

Product $P = AB$ ka slope $S$ ho, to $A$ ke ek cell aur $B$ ke ek cell ko ye milta hai

$$\frac{\partial r}{\partial A_{ij}} = \sum_{q} S_{iq} B_{jq} \qquad \frac{\partial r}{\partial B_{jq}} = \sum_{i} A_{ij} S_{iq}$$

jahan $r$ final result hai.

**Do sheets ke liye `matmul(a, b)` likho.** Nayi `Sheet` return karo jiski value `a.value @ b.value` ho, parents `(a, b)` hon aur `push` sahi ho. Koi bhi sheet **ek axis** wali ho sakti hai, jaise NumPy mein: `k` numbers wala 1-D `a` ek row ki tarah chalta hai, 1-D `b` ek column ki tarah, aur wo axis result mein nahi hota (do 1-D sheets se ek akela number banta hai, shape `()`). Slope ki shape hamesha uski value wali hoti hai. `a` aur `b` ke slopes mein pehle ke kaam ke numbers ho sakte hain: unme jodo. `a` aur `b` **ek hi** sheet ho sakti hain.
