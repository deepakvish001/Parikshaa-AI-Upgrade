Baarish aur delay ke beech Spearman correlation lautao, jahan barabar values average ranks share karti hain.

Ek flood wale din ka 900 minute ka delay koi bhi average bigaad deta hai, isliye sirf **order** gina jaata hai. List ki har value ko **jagah** do: sabse chhoti 1, agli 2, `n` tak. Barabar values ko unki gheri jagahon ka average milta hai: 30, 10, 30 ke liye 2.5, 1, 2.5.

Din $k$ ki dono lists me jagah $a_k$, $b_k$ aur means $\bar{a}$, $\bar{b}$ hon to:

$$\rho = \frac{\sum_{k} (a_k - \bar{a})(b_k - \bar{b})}{\sqrt{\sum_{k} (a_k - \bar{a})^2} \cdot \sqrt{\sum_{k} (b_k - \bar{b})^2}}$$

(1: same order, -1: ulta).

**`order_match(rain, delay)` likho.** Dono `n` values ke 1-D float arrays hain (baarish mm me, delay minutes me).

**$\rho$ ek number me return karo.** Kisi list ki saari values barabar hon to `0`. Inputs ko mat badalna.

50000 din ho sakte hain, to tez hona chahiye. Aas paas ka program cases padhta hai aur results print karta hai.
