Die ke counts se har face ka surprise bits me aur average surprise (entropy) lautao.

$N$ throws me $c_i$ count wale face ka share $p_i = c_i / N$. Uska surprise bits me:

$$s_i = \log_2 \frac{1}{p_i}$$

(share $1/2$ par 1 bit, $1/4$ par 2, pakke face par 0). Har throw ka average surprise:

$$H = \sum_{i:\ p_i > 0} p_i \cdot s_i$$

**`face_surprise(counts)` likho.** `counts` poore numbers ka 1-D array hai.

**Do cheezein return karo:** har face ke surprise ka float array, aur $H$. Jo face kabhi na aaya uski jagah `-1.0` rakho aur use $H$ me mat gino. Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
