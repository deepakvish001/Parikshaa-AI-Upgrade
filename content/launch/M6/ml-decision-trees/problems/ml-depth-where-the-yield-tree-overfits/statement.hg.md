Gehre regression tree ke liye training aur naye data par har depth ki error nikaalo, aur best depth chuno.

Har node ek `value` rakhta hai. **Depth $d$ par cut** matlab: khet root (depth 0) se shuru hokar leaf **ya** depth $d$ wale node tak neeche chalta hai; wahan ki `value` $\hat{y}$ hai.

$$E(d) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

$n$ kheton ki ginti, $\hat{y}_i$ aur $y_i$ khet $i$ ka prediction aur asli yield.

Tree arrays `feature`, `threshold`, `left`, `right`, `value` mein hai. Node 0 root hai. Khet `x` left jaata hai jab `x[feature] <= threshold`. Leaf mein `left = right = -1` (feature `-1`, threshold `0`). Baaki nodes kisi bhi kram mein numbered ho sakte hain.

**`errors_by_depth(tree, X, y, X_new, y_new)` likho.** `tree` paanch arrays ka tuple hai; `X` ka shape `(n, p)`, `X_new` ka `(m, p)`. $D$ sabse gehre node ki depth hai. **Teen cheezein return karo:** `X, y` par $d = 0, 1, \dots, D$ ki $D+1$ errors; `X_new, y_new` ki bhi; aur **sabse chhoti** depth jiski naye kheton par error sabse chhoti se `1e-9` ke andar ho.
