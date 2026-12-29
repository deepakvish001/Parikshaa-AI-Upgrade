Loan files ka dher kitna mila-jula hai, ye teen numbers se nikaalo.

Har file ka `k` results mein se ek result hai. `counts[c]` result $c$ wali files ki ginti hai, $N$ unka jod aur $p_c = \text{counts}_c / N$.

$$E = -\sum_{c} p_c \log_2 p_c \qquad G = 1 - \sum_{c} p_c^2$$

Bina file wale result ka $p_c = 0$ hai aur wo $E$ mein **theek 0** jodta hai.

Teesra number chukaye gaye amounts $a_1, \ldots, a_m$ ke liye hai, mean $\bar{a}$; $m$ se bhaag do, $m - 1$ se **nahi**:

$$V = \frac{1}{m} \sum_{i=1}^{m} (a_i - \bar{a})^2$$

**`how_mixed(counts, amounts)` likho.** `counts` 1-D integer array hai aur `amounts` 1-D float array. **Teen numbers `E, G, V` return karo.** Inputs mat badalna.
