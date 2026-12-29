Chhote network ki kaunsi layers quantisation se sabse zyada bigadti hain dhoondo, unme se `m` ko exact rakho, aur error naapo.

Input `X` me har row me ek example hai. $H_0 = X$ ke saath layer $l$ karti hai

$$H_l = f(H_{l-1} W_l + b_l)$$

jahan $f$ ReLU hai, har number ke liye $\max(0, x)$, **aakhri chhod kar** har layer me; aakhri layer me ReLU nahi. Network ka answer $H_{L}$ hai.

**Layer quantise karna** sirf uski weight matrix badalta hai, bias kabhi nahi. $\mathrm{top} = 2^{b-1} - 1$ aur poori matrix ke ek scale ke saath:

$$\mathrm{scale} = \frac{\max |W_l|}{\mathrm{top}}$$

$$W_l \to \mathrm{scale} \cdot \text{round}(W_l / \mathrm{scale})$$

Zeros wali matrix waisi hi rehti hai. Badle network ka **error** uske answer aur exact answer ke squared farak ka mean hai, answer ki saari rows aur columns par. Teen steps:

1. har layer ke liye **sirf wahi layer** quantise karke error nikaalo;
2. exact rakhne ko `m` layers chuno: baar baar na chuni hui me se sabse bade error wali lo. Us sabse bade se `0.000000001` se kam neeche wale errors uske barabar hain, aur tab input ke sabse paas wali layer lete hain;
3. **baaki saari layers saath** quantise karke is mix ka error nikaalo.

**`keep_exact(X, weights, biases, b, m)` likho.** `weights` aur `biases` arrays ki lists hain. `L` errors ki list, chuni layers badhte order me (layers 1 se numbered), aur mix ka error return karo. Inputs ko mat badalna.
