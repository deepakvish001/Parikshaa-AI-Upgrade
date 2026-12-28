Ek print ki dukaan ki daraaz mein `m` mohar hain. Har mohar `k` numbers ki list hai. Encoder `n` codes banata hai, unmein bhi `k` numbers hain, par printer sirf mohar use kar sakta hai. Isliye har code $z_i$ ki jagah sabse kam seedhi doori wali mohar $e_{s_i}$ aati hai, aur $s_i$ us mohar ka number hai, 0 se ginkar. Tie par **sabse chhota** number jeetta hai.

Decoder sirf chuni hui mohar $q_i = e_{s_i}$ dekhta hai aur uska loss $D$ hai. Uska gradient `G` diya gaya hai: row `i` $\partial D / \partial q_i$ hai. Poore loss mein do hisse aur judte hain, jahan $\gamma$ diya hua weight hai:

$$L = D + \frac{1}{n} \sum_{i=1}^{n} \|\bar{z}_i - e_{s_i}\|^2 + \frac{\gamma}{n} \sum_{i=1}^{n} \|z_i - \bar{e}_{s_i}\|^2$$

Bar ka matlab hai "ise ek tay number maano": uske andar se gradient nahi jaata. Isliye doosra hissa (**daraaz loss**) sirf mohar ko hilata hai, aur teesra (**wafadari loss**, $\gamma$ ke saath) sirf codes ko. Mohar chunne ka koi slope nahi hota, isliye $D$ ke liye ek aur rule hai: $q_i$ par uska gradient bina badle $z_i$ ko de diya jaata hai, aur mohar ko $D$ se kuch nahi milta.

**`use_drawer(Z, E, G, gamma)` likho**, jahan `Z` aur `G` ki shape `(n, k)` hai aur `E` ki `(m, k)`. Isi kram mein return karo:

- `s`, mohar ke numbers, shape `(n,)`;
- daraaz loss aur wafadari loss;
- **busy count** $\exp(-\sum_j p_j \log p_j)$, natural log ke saath, jahan $p_j$ un codes ka hissa hai jinhone mohar $j$ chuni; bina use wali mohar 0 jodti hain;
- `Z` ke liye $L$ ka gradient, shape `(n, k)`;
- `E` ke liye $L$ ka gradient, shape `(m, k)`.

`Z` aur `E` ke saare numbers `0.125` ke multiple hain, isliye squared distances exact hain aur ties asli hain. Inputs ko mat badalna.
