`L` layers ke ek chhote network ko kam bits mein store karna hai. Kuch layers ise aaram se jhel leti hain, kuch jawab bigaad deti hain. Hum `m` layers ko exact rakh sakte hain. Kaunsi?

Input `X` ki har row mein ek example hai. $H_0 = X$ ke saath, layer $l$ ye karti hai

$$H_l = f(H_{l-1} W_l + b_l)$$

jahan $f$ ReLU hai, har number ke liye $\max(0, x)$, **aakhri ko chhod kar** har layer mein; aakhri layer mein ReLU nahi hai. Network ka jawab $H_{L}$ hai.

**Layer ko quantise karna** sirf uski weight matrix badalta hai, bias kabhi nahi. $\mathrm{top} = 2^{b-1} - 1$ aur poori matrix ke ek scale ke saath:

$$\mathrm{scale} = \frac{\max |W_l|}{\mathrm{top}}$$

$$W_l \to \mathrm{scale} \cdot \text{round}(W_l / \mathrm{scale})$$

Zeros ki matrix waisi hi rehti hai.

Badle hue network ka **error** uske jawab aur exact jawab ke farq ke square ka mean hai, jawab ki saari rows aur saare columns par. Teen steps karo:

1. har layer ke liye **sirf usi layer** ko quantise karo aur error nikalo;
2. exact rakhne ke liye `m` layers chuno: baar baar un layers mein se sabse bade error wali lo jo abhi chuni nahi gayi. Jo errors us sabse bade error se `0.000000001` se kam neeche hon, wo uske barabar maane jaate hain, aur tab input ke sabse paas wali layer li jaati hai;
3. **baaki saari layers ko ek saath** quantise karo aur is mix ka error nikalo.

**`keep_exact(X, weights, biases, b, m)` likho.** `weights` aur `biases` arrays ki lists hain. `L` errors ki list, chuni hui layers badhte kram mein (layers ki ginti 1 se hai), aur mix ka error return karo. Inputs ko mat badalna.
