Aisi word table ka loss aur gradient nikaalo jo **do baar** use hoti hai (**weight tying**): word dhoondhne ke liye aur har word ko score dene ke liye.

Ek hi table `E` hai, `V` words me se har ek ke `d` numbers ki ek row. Model ek matrix `A` hai. Jagah `i`, jo word `ids[i]` padhti hai aur word `target[i]` guess karti hai:

$$h_i = E_{\text{ids}_i}\, A, \qquad s_i = h_i\, E^\top, \qquad p_i = \text{softmax}(s_i)$$

Yahan $h_i$ `d` numbers ki row aur $s_i$ `V` scores ki row hai. Loss saari `n` jagahon par mean hai, natural log ke saath:

$$L = -\frac{1}{n} \sum_{i} \log p_{i,\,\text{target}_i}$$

Hamein gradient $\partial L / \partial E$ chahiye: `E` ke har number ke liye, wo number badhe aur `A` waisa rahe to `L` kitni tezi se badhta hai. Number table me hi badalta hai, isliye wo har us jagah badalta hai jahan table use hoti hai.

**`table_gradient(E, A, ids, target)` likho.** `E` `(V, d)` shape ka float array hai, `A` `(d, d)` shape ka, `ids` aur `target` `(n,)` shape ke whole-number arrays. Unme ek hi word kai baar ho sakta hai. Loss aur gradient, `(V, d)` shape ka array, return karo. Scores size me 1000 se kahin bade ho sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
