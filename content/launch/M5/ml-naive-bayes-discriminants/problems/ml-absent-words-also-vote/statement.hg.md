Bernoulli Naive Bayes model se SMS ko folders mein daalo, jisme **gayab** word bhi gina jaata hai. Har SMS fixed list ke har word ke liye `1` (maujood) ya `0` (gayab) hai.

$n_c$ folder $c$ ke training SMS ki ginti, $n$ saare training SMS, $m_{c,w}$ folder $c$ ke wo SMS jinme word $w$ hai, aur $\alpha$ ek chhota smoothing number:

$$p_{c,w} = \frac{m_{c,w} + \alpha}{n_c + 2\alpha}$$

Naye SMS ke liye folder $c$ ka score list ke har word $w$ ka ek term jodta hai:

$$s_c = \log \frac{n_c}{n} + \sum_{w} \text{term}_{c,w}$$

Word maujood ho to term $\log p_{c,w}$, gayab ho to $\log(1 - p_{c,w})$. Saare logs natural hain.

**`score_messages(X, y, K, alpha, Q)` likho.** `X` `(n, V)` shape ki training table hai, `y` mein `0` se `K - 1` tak `n` folder numbers, `Q` mein naye SMS, shape `(m, V)`. **Scores**, shape `(m, K)`, **aur `m` chune folders return karo**. Sabse bada score jeetta hai; sabse bade se `0.000000001` ke andar wale barabar, tab **sabse chhota** folder number. Har folder mein kam se kam ek training SMS hai.
