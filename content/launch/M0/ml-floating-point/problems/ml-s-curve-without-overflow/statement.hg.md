Array ke har score ka sigmoid lautao, raaste me koi overflow hue bina.

**Sigmoid** (S-curve) score `x` ko 0 se 1 tak ke chance me badalta hai:

$$s(x) = \frac{1}{1 + \exp(-x)}$$

Score 0 par 0.5, bade score par lagbhag 1, bahut negative par lagbhag 0.

Dikkat $\exp$ me hai ($e \approx 2.718$ ki power). Sabse bada float lagbhag $1.8 \cdot 10^{308}$ hai, aur $\exp(710)$ usse bada hai: ye **overflow** hai, NumPy `inf` deta hai. $\exp(-800)$ itna chhota hai ki 0 ban jaata hai: ye **underflow** hai, yahan isse nuksaan nahi.

**`chance_of_passing(x)` likho.** `x` -10000 se 10000 tak ke scores ka 1-D array hai. Isme floats **ya poore numbers** (integer array) ho sakte hain.

**Usi lambai ka float array return karo jisme har score ka $s(x)$ ho.** Input ko mat badalna.

**Raaste me koi overflow nahi hona chahiye.** Aas paas ka program `np.seterr` lagata hai, to overflow, ya `inf / inf` jaisa galat step, program ko error se rok deta hai. Underflow allowed hai.
