Yavatmal mein ek plant doctor aur ek phone app, dono kapaas ki pattiyon ki wahi photos dekh kar beemari ka naam batate hain. Zyadatar pattiyan healthy hain, isliye app sirf aadat se "healthy" bole tab bhi dono aksar sehmat hote hain. Hume jaanna hai ki kitni sehmati kismat se zyada hai.

Table $C$ mein $K$ rows aur $K$ columns hain: $C_{ij}$ un photos ki ginti hai jinhe doctor ne $i$ kaha aur app ne $j$. $N$ poori table ka sum hai, $r_k$ row $k$ ka sum aur $c_k$ column $k$ ka sum. Tab

$$a = \frac{\sum_k C_{kk}}{N} \qquad e = \frac{\sum_k r_k c_k}{N^2}$$

Yahan $a$ un photos ka share hai jin par dono sehmat hain, aur $e$ wo share jin par dono kismat se sehmat hote agar har ek bas apni aadat par chalta. Do jaane-maane naap inhe milate hain:

$$\text{kappa} = \frac{a - e}{1 - e} \qquad \text{mcc} = \frac{a - e}{\sqrt{\left(1 - \sum_k \frac{r_k^2}{N^2}\right)\left(1 - \sum_k \frac{c_k^2}{N^2}\right)}}$$

Jis naap ka denominator 0 ho, uski value `0` maani jaati hai.

**`beyond_luck(table)` likho.** `table` ek $K \times K$ integer array hai. Teen numbers return karo: $a$, kappa aur mcc. Table ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai. Tables kai saal ki photos se bani hain, isliye counts bade ho sakte hain.
