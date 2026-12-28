Raipur ki ek khilaunon ki dukaan ke home page par har shopper ke liye `k` jagahein hain. Model jaanta hai ki shopper ko kaunse khilaune pasand aa sakte hain, par use ek laal gaadi bha jaaye to poora page laal gaadiyon se bhar deta hai. Dukaan ko aise pages chahiye jo achhe bhi hon **aur** mile-jule bhi.

Khilauna $a$ whole numbers ke vector $v_a$ se bataya jaata hai. Do khilaunon ki **likeness** unke vectors ka cosine hai:

$$\text{like}(a, b) = \frac{v_a \cdot v_b}{\|v_a\| \, \|v_b\|}$$

Agar koi vector poora zero hai to ye **0** hai. Har shopper ke `C` candidate khilaune hain, har ek ki relevance $r$ 0 se 1 tak. Page ek ek jagah karke bharta hai. Har step par jo candidate $a$ abhi nahi chuna gaya, use ye value milti hai

$$\lambda \cdot r_a - (1 - \lambda) \cdot \max_{b\ \text{picked}} \text{like}(a, b)$$

Pehli jagah ke liye kuch chuna nahi gaya, isliye value sirf $\lambda \cdot r_a$ hai. Sabse badi likeness **0 se neeche** bhi ho sakti hai; use waise hi lo. Sabse badi value wala candidate chuna jaata hai. Jo values sabse badi se $10^{-9}$ ke andar hain wo **uske barabar** maani jaati hain, aur unmein se **sabse chhota toy number** chuna jaata hai.

**`fresh_shelves(vectors, cands, rel, lam, k)` likho.** `vectors` ki shape `(m, d)` hai: row `a` khilaune `a` ki hai, ginti 0 se. `cands` aur `rel` ki shape `(S, C)` hai: ek row ek shopper, toy numbers **kisi bhi order** mein aur unki relevance. Teen cheezein return karo:

- pages, shape `(S, k)`: toy numbers usi order mein jismein chune gaye;
- **coverage**: kitne alag khilaune kam se kam ek page par hain, `m` se divide karke;
- **variety**: ek page ke liye uske khilaunon ke saare pairs par $1 - \text{like}(a, b)$ ka mean; phir shoppers par mean. `k = 1` ho to ye `0.0` hai.

Ek test mein saare shoppers ke milakar 40,000 tak candidates aur ek page par 40 tak jagahein ho sakti hain, isliye dheema program time se bahar ho jaata hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
