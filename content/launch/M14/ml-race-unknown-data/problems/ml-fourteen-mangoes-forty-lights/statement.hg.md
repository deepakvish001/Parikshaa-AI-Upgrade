`d` rangon ki wapas aati roshni se poore aamon ki mithaas predict karo, bahut kam kate aamon se seekh kar.

**`guess_sweetness(light, sweet, fresh)` likho.** `light` kate aamon ka `(n, d)` float array, `sweet` unki `n` naapi hui mithaas, `fresh` `(m, d)` poore aam. `m` andaazi mithaas return karo.

Data ke baare mein: rang paint ki dukaan jitne hain aur kate aam bahut kam. Meter exact nahi, kai rang lagbhag ek hi baat kehte hain, aur koi rang ek number par atka bhi ho sakta hai. Har kate aam par **bilkul theek** baithne wale weights poore aamon par aksar ek fixed number se behtar nahi the.

Tumhare $\hat y_i$, poore aamon ki asli values $y_i$ aur unka mean $\bar y$ ho to:

$$R = \sqrt{\frac{\sum_{i=1}^{m} (\hat y_i - y_i)^2}{\sum_{i=1}^{m} (y_i - \bar y)^2}}$$

Sabko ek fixed number bolne se $R \ge 1$. **Bar: file ke cases par $R$ ka mean zyada se zyada `0.42`.** Koi bhi method chalega; output dikhaye jaisa hona zaroori nahi. Har case alag lamp aur aam ki kism hai.
