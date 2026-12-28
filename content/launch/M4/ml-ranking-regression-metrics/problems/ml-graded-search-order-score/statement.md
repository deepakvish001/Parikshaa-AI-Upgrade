A pickle shop in Vijayawada sells online. For old searches a taster gave each pickle a **grade**: 0 means "not what was asked", a larger grade means a better match. The app's model gave each pickle a **score**, and the app shows the pickles with the highest score first. The owner asks: how good is that order?

A pickle with grade $g$ is worth $2^g - 1$ points. Lower places are seen less, so the points at place $j$ (counted from **1**) are divided by $\log_2(j + 1)$. With $g_j$ the grade of the pickle at place $j$, and $m$ pickles in the search:

$$\text{DCG}(k) = \sum_{j=1}^{\min(k, m)} \frac{2^{g_j} - 1}{\log_2(j + 1)}$$

The **ideal** DCG, $\text{IDCG}(k)$, is the largest DCG(k) that any order of **all** $m$ pickles of the search can reach. Then

$$\text{NDCG}(k) = \frac{\text{DCG}(k)}{\text{IDCG}(k)}$$

If the ideal is 0, there was nothing good to show, and NDCG is `0.0`.

**Write `order_score(scores, grades, k)`.** Both are matrices of the same shape `(q, m)`: one row a search, one column a pickle. Pickles with equal scores are shown with the **smaller column index first**. `k` can be larger than `m`. Return two arrays of shape `(q,)`: DCG and NDCG of each search. Do not change the inputs.

The program around your function reads the cases and prints the results.
