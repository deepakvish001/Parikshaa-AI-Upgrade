Har worker ki summary se saari rows ka exact mean aur variance nikaalo.

$K$ workers $D$ features ki kuch kuch rows lete hain. Worker $i$ sirf count $n_i$, har feature ka mean $m_i$ aur variance $v_i$ (divisor $n_i$) batata hai:

$$m_i = \frac{1}{n_i} \sum_{r} x_r \qquad v_i = \frac{1}{n_i} \sum_{r} (x_r - m_i)^2$$

Har feature ke liye nikaalo:

- `mean`: saari $N = \sum_i n_i$ rows ka mean;
- `var`: us mean ke aas paas saari $N$ rows ka variance, divisor $N$, **bilkul** waise jaise ek machine ne har row dekhi ho;
- `plain`: $v_i$ ka seedha average, har worker barabar.

Chhoti tables kuch spread chhupa leti hain: rows ek hi source se, variance $\sigma^2$ ke saath, aayein to $n$ rows wali table average mein ye dikhati hai

$$\mathbb{E}[v] = \frac{n - 1}{n} \sigma^2$$

- `share`: ek number, $\sigma^2$ ka wo hissa jo `plain` average mein dikhata hai: $\frac{n_i - 1}{n_i}$ ka seedha average.

**Bina** rows wala worker (count 0, means aur variances 0 likhe) har cheez se bahar hai, seedhe averages se bhi.

**`merge_tables(counts, means, variances)` likho.** `counts` $K$ lambai ka 1-D whole-number array hai; `means` aur `variances` `(K, D)` hain. `mean`, `var`, `plain` (length $D$) aur `share` return karo. Inputs ko mat badalna. Means million tak ho sakte hain jabki variances chhote.
