Har review ka ek vector uske word vectors ke weighted average se banao (aam shabd kam gine jaate hain), aur batao ki wo search vector ke kitna paas hai.

Id $j$ wale shabd ka vector $e_j$, `E` ki row $j$, hai aur share $f_j$, yaani poore text ka kitna hissa wo hai. Uska weight hai

$$g_j = \frac{a}{a + f_j}$$

jahan $a > 0$ diya hai. Sums review ki asli, jaani jagahon par chalte hain, aur do baar aaya shabd do baar gina jaata hai:

$$v = \frac{\sum_j g_j e_j}{\sum_j g_j}$$

Reviews `(n, L)` shape ki table `ids` me aate hain, saath me usi shape ki table `mask`:

- Jahan `mask` 0 hai wahan shabd nahi. Wahan id `0` hai aur uska koi matlab nahi.
- Jahan `mask` 1 aur id `-1` hai, shabd anjaan hai. Use dono sums se bahar rakho.
- Jis review me koi jaana shabd nahi, use zero vector milta hai.

Review ki search vector $q$ se nazdeeki cosine hai

$$c = \frac{v \cdot q}{\|v\| \, \|q\|}$$

jahan $\|v\|$, $v$ ki length hai. Dono me se ek length `0.000000001` se neeche ho to nazdeeki 0 hai.

**`review_vectors(E, share, ids, mask, q, a)` likho.** `E` ki shape `(V, d)` hai, `share` ki `(V,)` aur `q` ki `(d,)`. Do arrays return karo: har review ki nazdeeki, shape `(n,)`, aur vectors, shape `(n, d)`. Inputs ko mat badalna.
