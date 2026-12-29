Population stability index se naapo ki aaj ke data ka har feature purane training data se kitna khisak gaya hai.

**`moved_most(old, new, b)` likho.** `old` ka shape `(n, f)` aur `new` ka `(m, f)` hai: har row ek ride, har column ek feature.

Ek feature ke liye purani table ki non-missing values sort karo: $v_0 \le v_1 \le \dots \le v_{n'-1}$.

- **Edges.** $i = 1, \dots, b-1$ ke liye jagah $\lfloor i \cdot n' / b \rfloor$ wali value ek edge hai. Barabar edges ek baar rakhte hain. $n' = 0$ ho to koi edge nahi.
- **Bins.** Value ka bin number ye hai ki kitne edges usse chhote ya barabar hain. `nan` ka apna ek extra bin hai, jo tab bhi hota hai jab kuch missing na ho. To $e$ alag edges par $K = e + 2$ bins hain.
- **Shares.** Har count mein aadhi row extra milti hai. Table ki $N$ rows mein se $c_j$ bin $j$ mein hon (missing rows bhi $N$ mein gini jaati hain):

$$p_j = \frac{c_j + 0.5}{N + 0.5 \cdot K}$$

- **Shift.** $p$ purani se aur $q$ nayi se, **same bins** mein, natural log:

$$\text{shift} = \sum_{j=1}^{K} (q_j - p_j) \cdot \log\frac{q_j}{p_j}$$

**`f` shifts ka float array, aur sabse bade shift wale feature ka number** (0 se) return karo. Sabse bade se `0.000000001` ke andar wale shifts barabar hain; chhota feature number jeetta hai. Inputs ko mat badalna.
