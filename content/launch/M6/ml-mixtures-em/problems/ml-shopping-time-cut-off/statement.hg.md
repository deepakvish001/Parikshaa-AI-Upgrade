Aise times par normal curve fit karo jinme kuch ke baare mein sirf pata hai ki wo cut `c` se **zyada** hain; ek guess se `rounds` EM rounds chalao.

Ek round, $\mu, \sigma$ se agle tak:

1. Sirf "$c$ se zyada" wale time ke liye chhupa $x$ abhi ke normal curve par, $x > c$ tak **seemit**, chalta hai; expected values $\mathbb{E}$ isi curve se. Known time ki expected value wahi value.
2. Saare $n$ shoppers par naya mean:
$$\mu' = \frac{1}{n} \sum_i \mathbb{E}[x_i]$$
3. Naya variance **naye** mean ke aas-paas, expected value mein abhi wala curve hi:
$$v' = \frac{1}{n} \sum_i \mathbb{E}\left[(x_i - \mu')^2\right]$$
4. $v'$ $10^{-6}$ se kam ho to $10^{-6}$ lo. Phir $\sigma' = \sqrt{v'}$.

Aakhri round ke baad **score** known times par $\log f(x)$ ka jod plus baakiyon par $\log P(X > c)$ ka jod hai (natural log), $f$ normal density.

**`fit_cut_times(known, cuts, mu, sigma, rounds)` likho.** `known` mein poore times aur `cuts` mein values `c`; 1-D float arrays, ek khaali ho sakta hai. **Aakhri `mu`, aakhri `sigma` aur score return karo.** Inputs mat badalna.

NumPy aur `math` hai, jisme `math.erfc` hai. Cut abhi ke mean se 100,000 standard deviations upar ho sakta hai, jahan $P(X > c)$ float ki pahunch se bahut neeche hai, aur jawab tab bhi exact hona chahiye.
