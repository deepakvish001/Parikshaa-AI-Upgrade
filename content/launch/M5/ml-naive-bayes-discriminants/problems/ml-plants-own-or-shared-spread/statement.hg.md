Ek plant nursery har chhote paudhe par `d` cheezein naapti hai. Row `X[i]` species `kind[i]` ki hai, jo 0 se `K - 1` tak ka number hai. Kuch species ke paudhe ek jaise badhte hain, kuch mein bahut farq hota hai, isliye har species ka apna spread matrix hai. Paudhe kam hon to wo matrix bharosemand nahi hota, isliye nursery usme saajha matrix milati hai.

Species $k$ ke $n_k$ paudhe hain aur mean row $\mu_k$ hai:

$$C_k = \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

$$S_k = (1 - a) \cdot \frac{C_k}{n_k - 1} + a \cdot \frac{\sum_{j} C_j}{n - K}$$

Yahan $i \in k$ ka matlab species $k$ ke paudhe hai, $n$ saare paudhon ki ginti hai, aur $a$ (`blend`) 0, yaani sirf apna spread, se 1, yaani sirf saajha spread, tak jaata hai. Naye paudhe $x$ ko har species ke liye ye score milta hai

$$g_k(x) = -\frac{1}{2} \log \det S_k - \frac{1}{2} (x - \mu_k)^\top S_k^{-1} (x - \mu_k) + \log \frac{n_k}{n}$$

natural logarithm ke saath. $\det$ determinant hai.

**`name_plants(X, kind, K, blend, new)` likho.** `X` ka shape `(n, d)` hai aur `new` ka shape `(m, d)`. Length `m` ke do arrays return karo: sabse bade score wali species, aur wo score. Jin species ka score sabse bade score se `1e-7` ke andar hai, wo barabar hain: **sabse chhota** number lo. Inputs ko mat badalna.

Har species ke kam se kam do paudhe hain, aur har blended matrix `S_k` ka inverse hota hai. Naap metre mein bhi ho sakte hain aur micrometre mein bhi, isliye numbers bahut chhote ya bahut bade ho sakte hain.
