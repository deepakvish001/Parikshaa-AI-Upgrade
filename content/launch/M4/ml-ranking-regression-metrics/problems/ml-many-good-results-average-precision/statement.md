A book app in Patna shows a list of books for every search. Many books can be good for one search, so looking only at the first good one is not enough. The team wants a score that rises when **all** the good books come early.

For one search, let $h_j$ be the number of good books among the first $j$ places. At a place that holds a good book, the **precision** is $h_j / j$. Let $G$ be the number of good books for this search in the **whole shop**. Some of them may never have been shown, but they still count in $G$. Then

$$\text{AP}(k) = \frac{1}{\min(k, G)} \sum_{j \le k,\ j\ \text{good}} \frac{h_j}{j}$$

Only the first $k$ places are read. If the list is shorter than $k$, the whole list is read. Example: with $k = 5$, $G = 4$ and only one good book shown, at place 1, the score is $1/4$.

A search with $G = 0$ has no fair score, so it is **left out**. A search with $G > 0$ that showed nothing good, or nothing at all, scores 0 and is **counted**.

**Write `mean_ap(rel, lengths, totals, k)`.** The lists differ in length, so all of them lie one after another in one 1-D array `rel` of 0 and 1. Search `i` owns the next `lengths[i]` values, which can be none. `totals[i]` is its $G$. Return the mean of AP over the counted searches, and how many were counted. If no search is counted, the mean is `0.0`. Do not change the inputs.

The program around your function reads the cases and prints the results.
