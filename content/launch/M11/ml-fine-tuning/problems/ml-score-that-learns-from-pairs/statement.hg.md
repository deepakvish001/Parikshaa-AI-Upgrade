Ek linear **reward model** ka loss, accuracy aur gradient nikaalo, jise har pair ke chune jawab ko zyada score dena hai.

Har jawab $d$ features ki row hai. Weights $w$ ke saath jawab $x$ ka score $x \cdot w$ hai. Pair $i$ me $g_i$ chuna jawab aur $b_i$ doosra ho, to

$$m_i = g_i \cdot w - b_i \cdot w$$

**margin** hai. $n$ pairs par loss, natural log ke saath, hai

$$L = -\frac{1}{n} \sum_{i=1}^{n} \log \sigma(m_i), \quad \sigma(z) = \frac{1}{1 + \exp(-z)}$$

**`pair_lesson(good, bad, w)` likho.** `good` aur `bad` `(n, d)` shape ke float arrays hain, `w` ki shape `(d,)` hai. Teen cheezein return karo:

1. loss $L$,
2. accuracy: $m_i > 0$ wala pair 1, $m_i = 0$ wala aadha, aur $m_i < 0$ wala 0 ginta hai; mean lo,
3. gradient $\nabla_w L$, `(d,)` shape ka array.

Margins dono taraf hazaaron me ho sakte hain. Phir bhi jawab sahi aur finite hone chahiye. Inputs ko mat badalna.
