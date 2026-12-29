Har shopper ke `k` jagahon mein aise khilaune bharo jo relevant **aur** ek doosre se alag hon, ek baar mein ek chunkar.

Khilaune $a$ ka poore numbers ka vector $v_a$ hai. Do khilaunon ki **likeness** unke vectors ka cosine hai:

$$\text{like}(a, b) = \frac{v_a \cdot v_b}{\|v_a\| \, \|v_b\|}$$

Koi vector saara zero ho to ye **0** hai. Har shopper ke `C` candidate khilaune hain, har ek ki relevance $r$ 0 se 1 tak. Har step par har bina chune candidate $a$ ko ye value milti hai:

$$\lambda \cdot r_a - (1 - \lambda) \cdot \max_{b\ \text{picked}} \text{like}(a, b)$$

Pehli jagah ke liye value bas $\lambda \cdot r_a$ hai. Sabse badi likeness **0 se neeche** ho sakti hai; use waise hi lo. Sabse badi value chuno. Sabse badi se $10^{-9}$ ke andar wali values uske **barabar** maani jaati hain, aur unme **sabse chhota toy number** chuno.

**`fresh_shelves(vectors, cands, rel, lam, k)` likho.** `vectors` ka shape `(m, d)` hai: row `a` khilauna `a` (0 se). `cands` aur `rel` ka shape `(S, C)`: har shopper ki ek row, khilaune numbers **kisi bhi kram mein** aur unki relevance. **Teen cheezein return karo:**

- pages, shape `(S, k)`: khilaune numbers, chunne ke kram mein;
- **coverage**: kam se kam ek page par kitne alag khilaune hain, bhaag `m`;
- **variety**: ek page ke liye uske khilaunon ke saare jodon par $1 - \text{like}(a, b)$ ka mean; phir shoppers par mean. `k = 1` ho to `0.0`.

Test mein saare shoppers milakar 40,000 candidates aur page par 40 jagahein ho sakti hain, isliye slow program time out hoga. Inputs mat badalna.
