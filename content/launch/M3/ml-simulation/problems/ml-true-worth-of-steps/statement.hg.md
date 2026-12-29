Har travel plan ke liye visit average ka asymptotic variance nikaalo aur independent sampling se compare karo.

`k` areas ki values $f_i$ hain. Har plan $p$ ek poore numbers ki table $F$ hai: area $i$ ke baad agla $j$ ($i$ bhi ho sakta hai) is probability se:

$$P_{ij} = \frac{F_{ij}}{w_i}, \qquad w_i = \sum_j F_{ij}$$

$F$ ke har column ka sum usi number ki row jaisa hai, aur ek case ke saare plans ke row sums $w_i$ same, to har plan ke stationary shares $\pi_i = w_i / \sum_j w_j$. Har area har doosre tak pahunchta hai; pehla area $\pi$ se.

$M_n$ pehle $n$ notes ka average ho to $v = \lim n \cdot \text{Var}(M_n)$ (0 bhi ho sakta hai). Independent draws $s^2 = \sum_i \pi_i (f_i - \bar f)^2$, $\bar f = \sum_i \pi_i f_i$ dete. $c = v / s^2$.

**`worth_of_days(F, f)` likho.** `F` ki shape `(m, k, k)`, `f` ki `(k,)`.

**`m` values $v$ ka array, $c$ ka array, aur best plan ka index return karo:** **pehla** jiska $c$ sabse chhote se zyada se zyada `0.000001` upar ho. Exact limits do, bade $n$ ki values nahi.
