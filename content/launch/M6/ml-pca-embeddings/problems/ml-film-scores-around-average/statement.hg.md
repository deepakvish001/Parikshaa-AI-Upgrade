Har film ke scores ko uske average ke aas-paas centre karo aur films ke beech covariance table banao.

`scores` mein har member ($n$) ki row aur har film ka column hai. $x_{ia}$ member $i$ ka film $a$ ko score (0 se 100), $m_a$ column $a$ ka average:

$$c_{ia} = x_{ia} - m_a$$

Films $a$ aur $b$ ke liye spread table mein hai

$$S_{ab} = \frac{1}{n - 1} \sum_{i=1}^{n} c_{ia} \, c_{ib}$$

**`around_average(scores)` likho.** `scores` $(n, d)$ shape ka 2-D `int64` array hai. **Teen arrays return karo:** averages $(d,)$, centred scores $(n, d)$, aur spread table $(d, d)$. Ek hi member ho to zeros ki spread table do. `scores` mat badalna.
