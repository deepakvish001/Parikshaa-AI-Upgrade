Attention ko shabd ki jagah batane ka ek tareeka aisa bhi hai jisme vector mein kuch jodna nahi padta: vector ko **ghumao**. Seat 0 wala shabd jaisa hai waisa rehta hai, aur har agli seat use thoda aur ghumati hai.

Vector `x` mein `d` numbers hain, `d` even. Use paas paas ke jodon mein kaato: columns 0 aur 1, columns 2 aur 3, aur aage aise hi. Joda `k` kaagaz par ek point hai, aur seat `p` wale shabd ke liye wo origin ke gird is angle se ghoomta hai:

$$a_k = \frac{p}{base^{2k/d}} \qquad k = 0, 1, \ldots, d/2 - 1$$

$$y_{2k} = x_{2k} \cos a_k - x_{2k+1} \sin a_k$$

$$y_{2k+1} = x_{2k} \sin a_k + x_{2k+1} \cos a_k$$

Query aur key ka score un do **ghume hue** vectors ka dot product hai. Ek achhi jaanch: dono shabdon ko barabar seats khiskao, to score wahi rehna chahiye. Ghumane se vector ki lambai bhi kabhi nahi badalti.

Starter ka program is jaanch mein fail hota hai. `d = 2` par uske saare scores sahi hain. Par query 1 2 2 1 seat 3 par, key 2 1 1 2 seat 5 par aur base 100 lo: wo 0.896 deta hai, aur dono shabd 10 seats aage khiskane par 2.576. Lambai bhi badal jaati hai.

**Galti dhoondho aur `turn(X, pos, base)` theek karo.** `X` float64 hai, shape `(n, d)`, har row ek vector; `pos` int64 hai, shape `(n,)`, har row ki seat; `base` ek poora number hai. Ghume hue vectors, shape `(n, d)`, return karo, aur inputs ko mat badalna. Uske neeche wala function `turned_scores` sahi hai: wo `m` queries aur `n` keys ko ghumata hai aur unke scores, shape `(m, n)`, return karta hai.

In functions ke aas paas ka program cases padhta hai aur scores print karta hai.
