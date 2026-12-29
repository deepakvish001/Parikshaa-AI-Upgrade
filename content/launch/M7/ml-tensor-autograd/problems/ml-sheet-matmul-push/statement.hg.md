Chhote autograd engine ka matrix product uske backward pass ke saath likho, 1-D cases samet. Engine ka `+` taiyaar hai.

Yahan use hone wale engine parts:

- `Sheet(value, parents, push)` array `value` aur usi shape ka array `slope` rakhta hai. `parents` wo sheets hain jinse ye bani.
- `push` koi argument nahi leta. Jab wo call hota hai, nayi sheet ka slope final hota hai, aur wo har parent ka hissa us parent ke `slope` mein **jodta** hai.
- `settle(seed)` end sheet par `seed` ko slope rakhta hai aur har `push` call karta hai, aakhri sheet pehle.

Product $P = AB$ ka slope $S$ aur final result $r$ ho to:

$$\frac{\partial r}{\partial A_{ij}} = \sum_{q} S_{iq} B_{jq} \qquad \frac{\partial r}{\partial B_{jq}} = \sum_{i} A_{ij} S_{iq}$$

**Do sheets ke liye `matmul(a, b)` likho.** Naya `Sheet` return karo jiska value `a.value @ b.value`, parents `(a, b)` aur `push` sahi ho. Koi bhi sheet **ek axis** wali ho sakti hai, NumPy jaisa: `k` numbers wala 1-D `a` ek row hai, 1-D `b` ek column, aur wo axis result mein nahi hota (do 1-D sheets se ek number, shape `()`). Slope ka shape hamesha value jaisa hota hai. `a` aur `b` ke slopes mein pehle se numbers ho sakte hain: unme jodo. `a` aur `b` **ek hi** sheet ho sakti hai.
