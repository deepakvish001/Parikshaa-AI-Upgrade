Ek chhota program har bachche ko **score** `x` deta hai, koi bhi number, jo tab bada hota hai jab bachche ke pass hone ki ummeed zyada ho. **S-curve** (iska aam naam **sigmoid** hai) score ko 0 se 1 tak ke chance mein badalta hai:

$$s(x) = \frac{1}{1 + \exp(-x)}$$

Yahan $\exp(z)$ matlab $e$ ko khud se $z$ baar guna karna, jahan $e \approx 2.718$. Score 0 par 0.5 milta hai, bade score par lagbhag 1, bahut negative par lagbhag 0.

Dikkat $\exp$ ke size mein hai. Sabse bada float lagbhag $1.8 \cdot 10^{308}$ hai, aur $\exp(710)$ us se bhi bada hai. Ise **overflow** kehte hain: NumPy warning deta hai aur `inf` lautata hai. Ulti taraf, $\exp(-800)$ itna chhota hai ki rakha nahi jaata aur chupchap 0 ban jaata hai; ye **underflow** hai, aur yahan isse nuksaan nahi.

**`chance_of_passing(x)` likho.** `x` scores ka 1-D array hai, -10000 se 10000 tak. Isme floats ho sakte hain **ya poore numbers** (integer array). Utni hi lambai ka float array return karo jisme har score ka $s(x)$ ho. Input ko mat badalna.

**Raaste mein overflow nahi hona chahiye.** Function ke aas paas ka program `np.seterr` chalata hai, isliye overflow, ya `inf / inf` jaisa galat step, warning ki jagah error dekar program rok deta hai. Underflow chalega.
