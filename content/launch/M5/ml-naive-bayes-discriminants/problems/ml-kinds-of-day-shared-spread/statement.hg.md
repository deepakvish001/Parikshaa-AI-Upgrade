Linear discriminant analysis se dinon ko kinds mein baanto (fog, rain, clear wagairah, `0` se `K - 1`). Row `X[i]` mein din `i` ki `d` readings hain, aur `kind[i]` uski kind.

Har kind ka apna centre hai, par sabka **ek hi** spread matrix. $n_k$ kind $k$ ke din aur $\mu_k$ unki rows ka mean ho to:

$$S = \frac{1}{n - K} \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

$i \in k$ matlab kind $k$ ke din. Har kind ko weights aur ek bias milta hai (natural logarithm):

$$w_k = S^{-1} \mu_k$$

$$b_k = -\frac{1}{2} \mu_k^\top S^{-1} \mu_k + \log \frac{n_k}{n}$$

Naye din $x$ ko sabse bade score $w_k^\top x + b_k$ wali kind milti hai.

**`day_rules(X, kind, K, new)` likho.** `X` ka shape `(n, d)` aur `new` ka `(m, d)`. **Teen arrays return karo:** `(K, d)` shape ka `W`, `(K,)` shape ka `b`, aur `m` naye dinon ki kinds. Sabse bade se `1e-7` ke andar wale scores tie hain: **sabse chhoti** kind lo. Inputs mat badalna.

Har kind ka kam se kam ek din hai, aur `S` hamesha invert ho sakta hai.
