Har naye SMS ke liye us se `r` doori ke andar wale **har** purane message ki importance (0 se 100) ka average nikaalo. Message `d` counts ki row hai.

Naye message $q$ ke liye $N(q)$ wo purane messages $x_i$ hain jinki Euclidean doori zyada se zyada $r$ hai:

$$\sqrt{\sum_{j=1}^{d} (x_{ij} - q_j)^2} \le r$$

Theek $r$ doori wala message andar hai. $q$ ka jawab: wo kitne hain, aur unki importance $y_i$ ka mean:

$$\hat y(q) = \frac{1}{|N(q)|} \sum_{i \in N(q)} y_i$$

Koi andar na ho to count `0` aur mean `-1`.

**`ask_within(X, y, Q, r)` likho.** `X` `(n, d)` shape mein purane messages ka integer array hai, `y` `n` lambai ka integer array, `Q` `(m, d)` shape mein naye messages, aur `r` poora number. `m` lambai ke **do arrays return karo**: counts aur means. Inputs mat badalna.

Sabse bade test mein naye aur purane message ke 80 million jode hain. Har jode ka number ek saath memory mein mat rakho.
