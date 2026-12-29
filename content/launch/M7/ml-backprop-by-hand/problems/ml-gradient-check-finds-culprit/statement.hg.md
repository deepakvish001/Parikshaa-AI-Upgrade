Gradient checking se batao ki chhote network ka kaunsa claimed gradient entry sabse galat hai.

`X` `(n, d)`, targets `Y` `(n, k)`, aur

$$H = \tanh(X W_1 + b_1), \quad P = H W_2 + b_2$$

`W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, k)`, `b2` `(k,)`. Loss $L$ ek row ke `k` outputs par $(P - Y)^2$ jodta hai, phir **`n` rows par mean**.

Ek parameter $w$ ke liye, baaki fixed, **central difference** hai

$$g = \frac{L(w + \epsilon) - L(w - \epsilon)}{2 \epsilon}$$

$\epsilon$ = `eps`. $c$ claimed gradient ho to **relative error**

$$r = \frac{|g - c|}{\max(|g|, |c|, 0.001)}$$

**`find_culprit(X, Y, params, claimed, eps, limit)` likho.** `params` aur `claimed` keys `"W1"`, `"b1"`, `"W2"`, `"b2"` wali dictionaries hain; claimed gradient apne parameter ke shape ka. Sabse bade $r$ wali entry ke liye **teen cheezein return karo**: array ka naam, uski jagah tuple mein (matrix mein `(row, column)`, bias mein `(position,)`, 0 se) aur $r$. Sabse bada $r$ `limit` se upar na ho to `"none"`, `()` aur wo $r$. Inputs jaise mile waise chhodo.
