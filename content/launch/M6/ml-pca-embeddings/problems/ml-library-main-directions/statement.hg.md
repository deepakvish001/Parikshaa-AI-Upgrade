Wo `k` directions nikaalo jinme library readers sabse zyada alag hain.

`loans` mein har reader ($n$) ki row aur har shelf ($d$) ka column hai. Direction length 1 ki list $w$ hai. $c_i$ row $i$ minus average row ho to:

$$\text{var}(w) = \frac{1}{n - 1} \sum_{i=1}^{n} (c_i \cdot w)^2$$

Pehli direction ka variance sabse bada; doosri ka pehli se right angle wali directions mein sabse bada, aur aage.

**Sign rule:** har direction mein sabse bade absolute value wali entry positive ho. `1e-9` se kam farak wali absolute values barabar, tab **pehli** entry tay karti hai.

**`main_directions(loans, k)` likho.** `loans` 2-D `int64` array hai. **Do arrays return karo:** pehli `k` directions ke variances, bada pehle, shape $(k,)$, aur directions **rows** ke roop mein, shape $(k, d)$.

Har test mein pehle `k` variances ek doosre aur agle se sabse bade ke kam se kam 1 percent door hain.
