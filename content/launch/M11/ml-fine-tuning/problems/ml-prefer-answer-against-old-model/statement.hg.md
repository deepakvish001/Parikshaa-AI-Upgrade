Answer pairs ka DPO loss nikaalo: ek sawaal ka ek jawab chuna gaya aur doosra nahi, aur alag reward model nahi hai. **Naye** model ko tuning se pehle ki frozen copy, yaani **purane** model, se compare karte hain.

Dono models ne dono jawabon ke har token ki log-probability di hai. Mask batata hai kaunsi jagah ginti hai: jawab ke token ke liye 1, sawaal aur ant ki bharti ke liye 0. Mask 0 wali jagahon ke numbers ka koi matlab nahi.

Jawab ka **gain** uske gine tokens ka sum hai:

$$\text{gain} = \sum_{j} \text{mask}_j \cdot (\text{new}_j - \text{old}_j)$$

Pair $i$ ke liye $h_i$ chune jawab ka gain minus doosre ka gain hai. Strength $\beta$ ke saath pair ka loss hai

$$l_i = -\log \sigma(\beta \cdot h_i), \quad \sigma(z) = \frac{1}{1 + \exp(-z)}$$

**`push_of_pairs(good_new, good_old, good_mask, bad_new, bad_old, bad_mask, beta)` likho.** Saare arrays ki shape `(n, L)` hai: har row ek pair, har column ek jagah. Return karo

1. pairs par $l_i$ ka mean,
2. `(n,)` shape ka array jisme har pair ka **push** ho, $-\frac{\partial l_i}{\partial h_i}$. Ye pair ke apne loss ka slope hai, `n` se bhaag nahi hota.

$\beta \cdot h_i$ dono taraf hazaaron me ho sakta hai. Jis jawab me koi gina token nahi, uska gain 0 hai. Inputs ko mat badalna.
