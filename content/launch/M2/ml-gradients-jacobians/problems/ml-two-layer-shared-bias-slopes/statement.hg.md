Ek chhota network $n$ rows mein se har ek ke baare mein $k$ haan/na sawaalon ka jawab deta hai. Rows $X$ mein hain, shape `(n, d)`, sahi jawab $Y$ mein, shape `(n, k)`, sirf 0 aur 1. Hidden layer mein $m$ units hain:

$$Z = X W_1 + b_1, \qquad H = \tanh(Z), \qquad S = H W_2 + b_2$$

$W_1$ ka shape `(d, m)` hai aur $W_2$ ka shape `(m, k)`. Bias **har row** mein judta hai. Wo do shapes mein se ek mein aata hai: har column ka ek number ($b_1$ ke liye `(m,)`, $b_2$ ke liye `(k,)`), ya `(1,)` shape ka ek hi number jo saare columns share karte hain.

Loss sawaalon par sum hota hai aur rows par average:

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} \sum_{j=1}^{k} \left( \log(1 + \exp(S_{ij})) - Y_{ij} S_{ij} \right)$$

Log natural wala hai. $S$ ke numbers kai hazaar tak ja sakte hain, aur loss phir bhi sahi aana chahiye.

**`net_slopes(X, Y, W1, b1, W2, b2)` likho.** Paanch cheezein return karo: loss, aur $W_1$, $b_1$, $W_2$ aur $b_2$ se uske gradients. Gradient ka shape wahi hota hai jo us array ka: har entry us number se loss ka partial derivative hai. Inputs ko mat badalna.
