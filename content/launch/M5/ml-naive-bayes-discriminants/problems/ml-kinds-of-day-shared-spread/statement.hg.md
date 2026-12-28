Ek weather station ke paas `n` purane din hain. Row `X[i]` mein din `i` ki `d` readings hain, aur `kind[i]` batata hai ki wo kis prakaar ka din tha: kohra, baarish, saaf waghairah, jo 0 se `K - 1` tak likha hai.

Har prakaar ka apna centre hai, par sab prakaar **ek hi** spread matrix share karte hain. Maano $n_k$ prakaar $k$ ke dinon ki ginti hai aur $\mu_k$ unki rows ka mean. Shared matrix ye hai

$$S = \frac{1}{n - K} \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

jahan $i \in k$ ka matlab prakaar $k$ ke din hai. Phir har prakaar ko har reading ke liye ek weight aur ek bias milta hai, natural logarithm ke saath:

$$w_k = S^{-1} \mu_k$$

$$b_k = -\frac{1}{2} \mu_k^\top S^{-1} \mu_k + \log \frac{n_k}{n}$$

Naye din $x$ ko wo prakaar milta hai jiska score $w_k^\top x + b_k$ sabse bada hai.

**`day_rules(X, kind, K, new)` likho.** `X` ka shape `(n, d)` hai aur `new` ka shape `(m, d)`. Teen arrays return karo: `W` jiska shape `(K, d)` hai, `b` jiska shape `(K,)` hai, aur `m` naye dinon ke prakaar. Jin prakaaron ka score sabse bade score se `1e-7` ke andar hai, wo barabar hain: **sabse chhota** prakaar lo. Inputs ko mat badalna.

Har prakaar ka kam se kam ek din hai, aur `S` ka inverse hamesha hota hai.
