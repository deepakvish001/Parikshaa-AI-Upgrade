Park mein ek recorder har chidiya ki awaaz ke `d` numbers naapta hai. Hume wahan ki `k` kism ki chidiyan pata hain: kism $j$ saari awaazon ka $w_j$ hissa banati hai, aur uska measurement $c$ ek bell curve ki tarah phaila hai jiska mean $\mu_{jc}$ aur variance $v_{jc}$ hai, har measurement apne aap mein alag.

Kism $j$ ke liye awaaz $x_i$ ki weighted density ye hai

$$p_{ij} = w_j \cdot \prod_{c=1}^{d} \frac{1}{\sqrt{2 \pi v_{jc}}} \exp\left(-\frac{(x_{ic} - \mu_{jc})^2}{2 v_{jc}}\right)$$

Awaaz $i$ mein kism $j$ ka **share** $r_{ij} = p_{ij} / \sum_{m} p_{im}$ hai. Poori recording ka score $\sum_i \log \sum_j p_{ij}$ hai, natural log ke saath.

**`share_calls(x, weights, means, variances)` likho.** Shapes `(n, d)`, `(k,)`, `(k, d)` aur `(k, d)` hain. Shares ka array return karo, shape `(n, k)`, aur score.

Koi awaaz har chidiya se bahut door ho sakti hai, itni ki har $p_{ij}$ float ke liye bahut chhota ho. Tab bhi shares aur score sahi hone chahiye. Weight 0 bhi ho sakta hai: us kism ka share 0 hai.
