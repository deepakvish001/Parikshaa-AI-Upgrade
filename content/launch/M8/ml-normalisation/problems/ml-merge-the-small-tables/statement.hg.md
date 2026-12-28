$N$ rows aur $D$ features ka ek batch ek machine ke liye bahut bada hai, isliye $K$ workers uski thodi thodi rows lete hain. Worker $i$ ke paas $n_i$ rows hain aur wo sirf teen cheezein batata hai: ginti $n_i$, har feature ka mean $m_i$, aur har feature ka variance $v_i$, divisor $n_i$ ke saath:

$$m_i = \frac{1}{n_i} \sum_{r} x_r \qquad v_i = \frac{1}{n_i} \sum_{r} (x_r - m_i)^2$$

Rows khud ab nahi hain. In reports se har feature ke liye nikalo:

- `mean`: saari $N = \sum_i n_i$ rows ka mean;
- `var`: us mean ke aas paas saari $N$ rows ka variance, divisor $N$ ke saath, **bilkul** waisa jaise ek hi machine ne har row dekhi ho;
- `plain`: variances $v_i$ ka seedha average, jisme har worker barabar gina jaata hai.

Chhoti tables spread ka kuch hissa chhupa bhi leti hain. Agar saari rows ek hi source se aati hain jiska variance $\sigma^2$ hai, to $n$ rows ki table average mein sirf itna dikhati hai

$$\mathbb{E}[v] = \frac{n - 1}{n} \sigma^2$$

- `share`: ek number, $\sigma^2$ ka wo hissa jo `plain` average mein dikhata hai. Ye $\frac{n_i - 1}{n_i}$ ka seedha average hai.

Ho sakta hai kisi worker ko **koi** row na mili ho: uski ginti 0 hai aur uske means aur variances 0 likhe hain. Aisa worker har cheez se bahar rehta hai, dono seedhe averages se bhi.

**`merge_tables(counts, means, variances)` likho.** `counts` lambai $K$ ka 1-D whole-number array hai; `means` aur `variances` ka shape $(K, D)$ hai. `mean`, `var` aur `plain` return karo, jo lambai $D$ ke 1-D arrays hain, aur number `share`. Inputs ko mat badalna.

Means bade ho sakte hain, das lakh tak, jabki variances chhote hon. Function ke aas paas ka program cases padhta hai aur result print karta hai.
