`tanh` aur binary cross-entropy wale do-layer network ka loss aur saare gradients nikaalo.

Rows $X$, `(n, d)`, aur sahi jawab $Y$, `(n, k)`, 0 aur 1 ke.

$$Z = X W_1 + b_1, \qquad H = \tanh(Z), \qquad S = H W_2 + b_2$$

$W_1$ `(d, m)` hai, $W_2$ `(m, k)`. Bias **har row** me judta hai. Wo har column ka ek number hai ($b_1$ ke liye `(m,)`, $b_2$ ke liye `(k,)`) ya shape `(1,)` ka ek number jo saare columns share karte hain.

Loss outputs par juda aur rows par average hai:

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} \sum_{j=1}^{k} \left( \log(1 + \exp(S_{ij})) - Y_{ij} S_{ij} \right)$$

Natural log. $S$ ki entries kai hazaar ho sakti hain, loss phir bhi sahi aana chahiye.

**`net_slopes(X, Y, W1, b1, W2, b2)` likho.**

**Paanch cheezein return karo: loss aur $W_1$, $b_1$, $W_2$, $b_2$ ke gradients.** Har gradient ki shape uske array jaisi hai: har entry us number ka partial derivative. Inputs ko mat badalna.
