Backtest se chaar forecasting rules mein se chuno: beete din $e$ par sirf $x_0, \ldots, x_{e-1}$ pata hain, aur tum din $e, e+1, \ldots, e + \text{ahead} - 1$ guess karte ho.

$m$ `season` hai. Rounds $e = \text{first},\ \text{first} + \text{stride},\ \text{first} + 2 \cdot \text{stride}, \ldots$ jab tak $e + \text{ahead} \le n$.

Din $e + j$, $j = 0, 1, \ldots$ ke liye:

- rule 0, aakhri value: $x_{e-1}$
- rule 1, rhythm mein wahi jagah: $x_{e - m + (j \bmod m)}$
- rule 2, saare known dinon ka mean
- rule 3, pehle aur aakhri known din se guzarti line: $x_{e-1} + (j + 1) \cdot \frac{x_{e-1} - x_0}{e - 1}$

Round ka scale, sirf known dinon se (50 tickets ki galti chhote cinema ke liye badi aur bade ke liye chhoti hai):

$$q_e = \frac{1}{e - m} \sum_{t=m}^{e-1} |x_t - x_{t-m}|$$

$$\text{score} = \frac{1}{q_e} \cdot \frac{1}{\text{ahead}} \sum_{j=0}^{\text{ahead}-1} |x_{e+j} - \text{guess}_j|$$

$q_e = 0$ wala round saare rules ke liye chhod diya jaata hai. Rule ka final score bache rounds ka mean.

**`honest_test(tickets, season, first, ahead, stride)` likho.** `tickets` poore numbers ka 1-D array hai. **Best rule** (sabse chhota final score) **aur chaaron final scores ka float array return karo**. Sabse chhote se zyada se zyada `1e-9` upar wale scores barabar; sabse chhota rule number jeetta hai. Koi round na bache to `-1` aur chaar zeros. Input mat badalna.
