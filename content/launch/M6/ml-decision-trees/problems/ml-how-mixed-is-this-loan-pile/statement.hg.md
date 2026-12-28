Ek loan desk apni purani files ke dher banata hai. Achhe dher mein ek hi tarah ki files hoti hain. Desk ko aise numbers chahiye jo batayein ki dher **kitna mila-jula** hai.

Har file ka `k` mein se ek result hai (paisa aaya, der se aaya, kabhi nahi aaya, ...). `counts[c]` result $c$ wali files ki ginti hai, $N$ saari counts ka jod hai aur $p_c = \text{counts}_c / N$ result $c$ ka hissa hai. Pehle do numbers ye hain

$$E = -\sum_{c} p_c \log_2 p_c \qquad G = 1 - \sum_{c} p_c^2$$

Jis result ki koi file nahi, uska $p_c = 0$ hai aur wo $E$ mein **theek 0** jodta hai.

Desk ke paas wapas aaye amounts ki list $a_1, \ldots, a_m$ bhi hai, jiska mean $\bar{a}$ hai. Teesra number mean se doori ke square ka mean hai. $m$ se divide karo, $m - 1$ se **nahi**:

$$V = \frac{1}{m} \sum_{i=1}^{m} (a_i - \bar{a})^2$$

**`how_mixed(counts, amounts)` likho.** `counts` 1-D integer array hai aur `amounts` 1-D float array. Teeno numbers `E, G, V` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
