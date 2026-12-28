Gaon ka bijli office din ke notes (garmi, hawa, haat ka din wagairah, `d` columns) se kal ka load guess karta hai. Row $x$ ka guess $w \cdot x + b$ hai: har column ka ek weight aur ek base $b$.

Weights chunne wali machine mein har column ka ek **dial** hai. $k_j$ par rakha dial column $j$ ke weight par $e^{k_j} w_j^2$ ka charge lagata hai. Base par charge nahi hai. `n` purani rows `X` aur unke load `y` se machine hamesha wo $w$ aur $b$ chunti hai jo ise sabse chhota kare:

$$\frac{1}{n} \sum_{i=1}^{n} (w \cdot x_i + b - y_i)^2 + \sum_{j=1}^{d} e^{k_j} w_j^2$$

Phir is chunaav ko `m` doosri rows `X2` aur unke load `y2` par mark milta hai. Mark wahan ke squared errors ka mean hai, bina kisi charge ke, isliye kam behtar hai:

$$S = \frac{1}{m} \sum_{i=1}^{m} (w \cdot x_i + b - y_i)^2$$

**`dial_slopes(X, y, X2, y2, k)` likho.** `X` ka shape `(n, d)` hai, `X2` ka `(m, d)`, baaki 1-D hain. Mark $S$ aur `d` numbers ka ek array return karo: har dial ke liye slope

$$\frac{\partial S}{\partial k_j}$$

yaani jab sirf dial $j$ zara sa ghumaya jaaye aur machine $w$ aur $b$ dobara chune, to mark kitni tezi se badalta hai. Slopes rounding tak bilkul sahi hone chahiye, aur `d` bada ho sakta hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
