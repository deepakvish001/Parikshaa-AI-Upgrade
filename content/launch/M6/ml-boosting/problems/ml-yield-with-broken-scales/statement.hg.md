Ek block office bahut se kheton ki kuch readings jaanta hai: baarish, soil, dhalaan aur aise hi, har ek 0 se 100 tak. **Training farms** ke liye uske paas taulne ke register se yield bhi hai. Baaki kheton ke liye use prediction chahiye. Par taraazu aksar kharab the, aur kisi ne likha nahi ki kab.

**`predict_yield(X, y, X_new)` likho.** `X` ka shape `(n, p)` hai, `y` ki lambai `n`, `X_new` ka shape `(m, p)`. `m` predicted yields return karo. Kaise karna hai, ye aapki marzi hai.

Kya pata hai:

- Khet ki asli yield $r$ uski kuch readings par nirbhar hai, hamesha sab par nahi. Koi list nahi batati ki kaunsi readings maayne rakhti hain, ya kaise.
- Theek taraazu asli yield plus thodi kismat likhta hai, lagbhag 3 upar ya neeche (normal, standard deviation 3).
- Lagbhag **chaar mein se ek khet** kharab taraazu par tola gaya. Tab register mein bilkul galat number hota hai, zyadatar bahut bada, kabhi 0. Kuch galat numbers normal dikhte hain: kamzor khet ke aage acche khet jaisi yield likhi ho sakti hai.
- District `0` practice ke liye hai: sirf 10 se 40 training farms, koi kismat nahi, aur kam kharab taraazu. Baaki sab districts mein 1500 ya zyada training farms hain.

**Kab accept hoga?** Judge `m` naye kheton ki asli yields $r_i$ jaanta hai; $\hat{y}_i$ aapka prediction hai. Har case mein mean absolute error is line tak aana chahiye:

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 3.5$$

Saare kheton ke liye ek hi beech ki value lagbhag 16 se chookti hai. Bina fixed seed ke random numbers mat use karna. Inputs ko mat badalna.
