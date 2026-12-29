Readings se khet ki yield predict karo, jab lagbhag ek chauthai training yields buri tarah galat hain.

**`predict_yield(X, y, X_new)` likho.** `X` ka shape `(n, p)`, `y` ki lambai `n`, `X_new` ka `(m, p)`. **`m` predicted yields return karo.** Kaise karo ye tum par hai. Readings 0 se 100 tak hain.

- Asli yield $r$ kuch readings par nirbhar hai, hamesha sab par nahi. Koi list nahi batati kaunsi, ya kaise.
- Achha taraazu asli yield plus lagbhag 3 upar-neeche likhta hai (normal, standard deviation 3).
- Lagbhag **chaar mein se ek khet** toote taraazu par tola gaya: register mein bilkul galat number, zyada tar bahut bada, kabhi 0. Kuch galat numbers bilkul aam lagte hain.
- District `0` practice ke liye hai: 10 se 40 training khet, koi luck nahi, kam toote taraazu. Baaki har district mein 1500 ya zyada training khet.

**Kab manzoor:** `m` naye kheton ki asli yield $r_i$ aur tumhari $\hat{y}_i$ ke saath, har case mein

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 3.5$$

Sab kheton ke liye ek beech wali value lagbhag 16 se chookti hai. Bina fixed seed ke random numbers mat use karo. Inputs mat badalna.
