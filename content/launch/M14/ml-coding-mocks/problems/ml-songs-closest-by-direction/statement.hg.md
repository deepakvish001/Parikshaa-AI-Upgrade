`closest_songs(table, query, k)` theek karo, jo cosine similarity se listener ke sabse paas wale gaane dhundhta hai. 4 gaano aur 4 numbers wale demo mein chala, par hazaaron gaano wali asli table par error se ruk jaata hai, aur demo mein bhi pehla gaana galat diya.

**Ise kya karna chahiye.** `table` float array `(n, d)` hai, har row ek gaana; `query` `(d,)`. Gaane $x$ aur listener $q$ ki closeness:

$$s(x, q) = \frac{x \cdot q}{\|x\| \, \|q\|}$$

$x \cdot q$ products ka jod hai, $\|x\|$ squares ke jod ka square root. $x$ ya $q$ poora zeros ho to closeness 0. Har closeness ko 9 decimals tak round karo.

**Sabse paas wale `k` gaano ke row numbers (paas wala pehle), aur usi order mein unki rounded closeness return karo.** Barabar rounded closeness: chhota row number pehle. Inputs ko mat badalna.

Program theek karo ya function dobara likho.
