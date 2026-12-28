Ek help desk par senior ek hi sawaal ke do jawaab padhta hai aur behtar wala chunta hai. Ek **reward model** ko seekhna hai ki chune hue jawaab ko zyada score de.

Har jawaab $d$ features ki ek row hai. Weights $w$ ke saath jawaab $x$ ka score $x \cdot w$ hai. Pair $i$ mein $g_i$ chuna hua jawaab hai, $b_i$ doosra, aur

$$m_i = g_i \cdot w - b_i \cdot w$$

uska **margin** hai. $n$ pairs par loss, natural log ke saath, ye hai:

$$L = -\frac{1}{n} \sum_{i=1}^{n} \log \sigma(m_i), \quad \sigma(z) = \frac{1}{1 + \exp(-z)}$$

**`pair_lesson(good, bad, w)` likho.** `good` aur `bad` shape `(n, d)` ke float arrays hain, `w` ki shape `(d,)` hai. Teen cheezein return karo:

1. loss $L$,
2. accuracy: $m_i > 0$ ho to pair 1 gina jaata hai, $m_i = 0$ ho to aadha, aur $m_i < 0$ ho to 0; inka mean lo,
3. gradient $\nabla_w L$, shape `(d,)` ka array.

Margins hazaaron mein ho sakte hain, dono taraf. Jawaab phir bhi sahi aur finite hone chahiye. Inputs ko mat badalna.
