Score how good a ranking is with DCG and NDCG. Each pickle has a **grade** (0 means "not what was asked", larger is better) and a model **score**; the highest scores are shown first.

A pickle with grade $g$ is worth $2^g - 1$ points, and the points at place $j$ (counted from **1**) are divided by $\log_2(j + 1)$. With $g_j$ the grade at place $j$, and $m$ pickles in the search:

$$\text{DCG}(k) = \sum_{j=1}^{\min(k, m)} \frac{2^{g_j} - 1}{\log_2(j + 1)}$$

The **ideal** DCG, $\text{IDCG}(k)$, is the largest DCG(k) that any order of **all** $m$ pickles of the search can reach. Then

$$\text{NDCG}(k) = \frac{\text{DCG}(k)}{\text{IDCG}(k)}$$

If the ideal is 0, NDCG is `0.0`.

**Write `order_score(scores, grades, k)`.** Both are matrices of shape `(q, m)`: one row a search, one column a pickle. Equal scores are shown with the **smaller column index first**. `k` can be larger than `m`. **Return two arrays** of shape `(q,)`: DCG and NDCG of each search. Do not change the inputs.
