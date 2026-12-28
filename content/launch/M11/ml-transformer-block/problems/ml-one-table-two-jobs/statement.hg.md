Kai language models shabdon ke vectors ki sirf **ek** table `E` rakhte hain, `V` shabdon mein se har ek ke liye `d` numbers ki ek row. Ye table do kaam karti hai. Shuru mein shabd ka number apni row uthata hai. Ant mein model ka vector **har** row se milaya jaata hai, aur usi se har shabd ko score milta hai. Is saanjhe istemaal ko **weight tying** kehte hain, aur isse utni hi badi doosri table bach jaati hai.

Baaki model ko hum ek matrix `A` tak chhota kar dete hain. Jagah `i` shabd `ids[i]` padhti hai aur use shabd `target[i]` batana hai:

$$h_i = E_{\text{ids}_i}\, A, \qquad s_i = h_i\, E^\top, \qquad p_i = \text{softmax}(s_i)$$

Yahan $h_i$ `d` numbers ki row hai aur $s_i$ `V` scores ki row. Loss saari `n` jagahon ka mean hai, natural log ke saath:

$$L = -\frac{1}{n} \sum_{i} \log p_{i,\,\text{target}_i}$$

Table ko train karne ke liye uska gradient $\partial L / \partial E$ chahiye: `E` ke har number ke liye, sirf wahi number badhe aur `A` waisa hi rahe to `L` kitni tezi se badhta hai. Number table mein hi badalta hai, isliye jahan jahan table kaam aati hai wahan sab jagah badalta hai.

**`table_gradient(E, A, ids, target)` likho.** `E` shape `(V, d)` ka float array hai, `A` shape `(d, d)` ka float array, `ids` aur `target` shape `(n,)` ke whole-number arrays. Unmein ek hi shabd kai baar aa sakta hai. Loss aur gradient return karo; gradient shape `(V, d)` ka array hai. Scores size mein 1000 se kahin bade ho sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
