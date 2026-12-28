Kheton ki gehun ki yield batane wali ek tree bahut gehri banayi gayi hai. Sirf leaf nahi, har node ek `value` rakhta hai: agar safar wahin khatam ho to wahi prediction hai. Isliye tree ko dobara banaye bina kisi bhi depth par kaata ja sakta hai.

**Depth $d$ par kaatna** matlab: khet root (depth 0) se shuru karke neeche jaata hai jab tak leaf **ya** depth $d$ ka node na mile; wahan ki `value` uski prediction $\hat{y}$ hai. Error hai mean squared error

$$E(d) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

Yahan $n$ kheton ki ginti hai, aur $\hat{y}_i$ aur $y_i$ khet $i$ ki prediction aur asli yield hain.

Tree arrays mein di gayi hai: `feature`, `threshold`, `left`, `right`, `value`. Node 0 root hai. Khet `x` left jaata hai jab `x[feature] <= threshold`, warna right. Leaf ka `left = right = -1` hai (feature `-1`, threshold `0`). Baaki nodes ke number kisi bhi kram mein ho sakte hain.

**`errors_by_depth(tree, X, y, X_new, y_new)` likho.** `tree` paanch arrays ka tuple hai; `X` ka shape `(n, p)` hai aur `X_new` ka `(m, p)`. Maan lo $D$ sabse gehre node ki depth hai. Teen cheezein return karo: training kheton `X, y` par $d = 0, 1, \dots, D$ ke $D+1$ errors; naye kheton `X_new, y_new` par wahi; aur **sabse chhoti** depth jiska naye kheton wala error sabse chhote error se `1e-9` ke andar hai.
