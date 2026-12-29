Jab kai items ka score same ho to average precision ties ke andar ke random order par depend karta hai. Uska exact mean aur standard deviation nikaalo.

**`tied_precision(size, hits)` likho.** Dono 1-D int64 arrays hain, har tie group ki ek entry, best score pehle: group `g` mein `size[g]` players, unme `hits[g]` **hits**. Group ke andar har order barabar mumkin; groups alag-alag shuffle hote hain.

Ek order mein jagah $i$ par hit ho to $h_i = 1$, warna 0, aur $R$ hits ki ginti:

$$\text{AP} = \frac{100}{R} \sum_{i=1}^{n} h_i \cdot \frac{h_1 + h_2 + \dots + h_i}{i}$$

**Saare orders par AP ka exact mean aur uska exact standard deviation return karo** (mean se squared doori ke mean ka root; `n - 1` nahi). Koi hit na ho to `0, 0`. Inputs ko mat badalna.

Random orders sample karna kaafi exact nahi.
