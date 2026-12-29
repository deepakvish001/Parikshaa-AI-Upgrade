Har values ki row ke liye, teen convex functions par batao ki `f` ke baad average lena, average ke `f` se kitna zyada hai.

$X$ values $x_1, \dots, x_d$ leta hai, weights $w_j$ ke saath, to $p_j = w_j / \sum_k w_k$, aur mean $\mathbb{E}[X] = \sum_j p_j x_j$. Convex (upar mudne wale) $f$ ke liye $\mathbb{E}[f(X)] \ge f(\mathbb{E}[X])$. Gaps:

- $f(x) = x^2$: $g_1 = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$.
- $f(x) = e^x$ (itne bade ki store nahi hote, isliye log lo): $g_2 = \log \mathbb{E}[e^X] - \mathbb{E}[X]$.
- $f(x) = -\log x$: $g_3 = \log(\mathbb{E}[X]) - \mathbb{E}[\log X]$.

**`order_gaps(X, w)` likho.** `X` shape `(n, d)` ka float array hai, har row ek variable, sab rows ke weights same. `w` lambai `d` ka float array hai, weights 0 ya zyada, kam se kam ek 0 se upar; unka jod 1 hona zaroori nahi. Weight 0 wali value kabhi nahi hoti.

**Shape `(n, 3)` ka array return karo, har row me $g_1, g_2, g_3$.**

Values 0.01 se 1000000 tak hain, aur paas paas wali badi values ki row ka jawab bhi sahi hona chahiye. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
