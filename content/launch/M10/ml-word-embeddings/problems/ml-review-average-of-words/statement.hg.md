Ek online dukaan ke paas har jaane hue shabd ka ek vector hai. Use har review ka ek vector chahiye, taaki search apne paas ke reviews dhoondh sake. Aam shabd kam ginne chahiye aur kam aane wale zyada.

Id $j$ wale shabd ka vector $e_j$ hai, yaani `E` ki row $j$, aur share $f_j$ hai, yaani wo saare text ka kitna hissa hai. Uska weight hai

$$g_j = \frac{a}{a + f_j}$$

jahan $a > 0$ diya hua hai. Review ka vector uske shabdon ka weighted average hai. Sums review ki asli, jaani hui jagahon par chalte hain, aur do baar aane wala shabd do baar gina jaata hai:

$$v = \frac{\sum_j g_j e_j}{\sum_j g_j}$$

Reviews shape `(n, L)` ki table `ids` mein aate hain, aur usi shape ki table `mask` ke saath:

- Jahan `mask` 0 hai wahan koi shabd nahi hai. Wahan id `0` hai aur uska koi matlab nahi.
- Jahan `mask` 1 hai aur id `-1` hai, wahan shabd anjaan hai. Wo dono sums se bahar rehta hai.
- Jis review mein koi jaana hua shabd nahi, use zero vector milta hai.

Review ki search vector $q$ se nazdeeki cosine hai

$$c = \frac{v \cdot q}{\|v\| \, \|q\|}$$

jahan $\|v\|$ yaani $v$ ki lambai. Agar dono mein se koi lambai `0.000000001` se kam ho, to nazdeeki 0 hai.

**`review_vectors(E, share, ids, mask, q, a)` likho.** `E` ki shape `(V, d)` hai, `share` ki `(V,)` aur `q` ki `(d,)`. Do arrays return karo: har review ki nazdeeki, shape `(n,)`, aur vectors, shape `(n, d)`. Inputs ko mat badalna.
