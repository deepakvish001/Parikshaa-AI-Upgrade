Ek help desk model pairs par tune hota hai: ek sawaal ke liye ek jawaab chuna gaya aur doosra nahi. Alag se koi reward model nahi hai. **New** model ko tuning se pehle ki uski apni frozen copy, **old** model, se milaya jaata hai.

Dono models ne dono jawaab padhe hain aur har token ki log-probability di hai. Mask batata hai ki kaunsi jagah ginni hai: jawaab ke token ke liye 1, sawaal aur ant ki filling ke liye 0. Jahan mask 0 hai, wahan ke numbers ka koi matlab nahi.

Ek jawaab ka **gain** uske gine hue tokens ka sum hai:

$$\text{gain} = \sum_{j} \text{mask}_j \cdot (\text{new}_j - \text{old}_j)$$

Pair $i$ ke liye $h_i$ chune hue jawaab ka gain minus doosre ka gain hai. Strength $\beta$ ke saath pair ka loss ye hai:

$$l_i = -\log \sigma(\beta \cdot h_i), \quad \sigma(z) = \frac{1}{1 + \exp(-z)}$$

**`push_of_pairs(good_new, good_old, good_mask, bad_new, bad_old, bad_mask, beta)` likho.** Saare arrays ki shape `(n, L)` hai: ek row ek pair, ek column ek jagah. Return karo

1. pairs par $l_i$ ka mean,
2. shape `(n,)` ka array jisme har pair ka **push** ho, $-\frac{\partial l_i}{\partial h_i}$. Ye pair ke apne loss ka slope hai, `n` se divide nahi hota.

$\beta \cdot h_i$ hazaaron mein ho sakta hai, dono taraf. Jis jawaab mein koi gina hua token nahi, uska gain 0 hai. Inputs ko mat badalna.
