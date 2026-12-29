Aisi search result lists ko score karo jinme kai achhi kitaabein ho sakti hain; score tab badhe jab **saari** achhi kitaabein jaldi aayein.

Ek search ke liye $h_j$ pehli $j$ jagahon mein achhi kitaabon ki ginti hai. Achhi kitaab wali jagah par **precision** $h_j / j$ hai. $G$ is search ke liye **poori dukaan** mein achhi kitaabon ki ginti hai; kuch kabhi dikhayi hi na gayi hon, tab bhi gini jaati hain. Phir

$$\text{AP}(k) = \frac{1}{\min(k, G)} \sum_{j \le k,\ j\ \text{good}} \frac{h_j}{j}$$

Sirf pehli $k$ jagahein padhi jaati hain, ya list chhoti ho to poori. Example: $k = 5$, $G = 4$ aur sirf ek achhi kitaab jagah 1 par ho, to score $1/4$ hai.

$G = 0$ wali search **chhod di** jaati hai. $G > 0$ wali search jisne kuch achha nahi dikhaya, ya kuch bhi nahi, uska score 0 hai aur wo **gini** jaati hai.

**`mean_ap(rel, lengths, totals, k)` likho.** Lists ki lambai alag hai, isliye wo 0 aur 1 ke ek 1-D array `rel` mein ek ke baad ek padi hain. Search `i` ke agle `lengths[i]` values hain, jo zero bhi ho sakte hain. `totals[i]` uska $G$ hai. **Gini hui searches ka mean AP aur unki ginti return karo.** Koi na gini jaaye to mean `0.0` hai. Inputs mat badalna.
