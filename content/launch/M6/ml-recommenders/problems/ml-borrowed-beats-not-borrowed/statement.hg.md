Kisne kaunsi comic li, isse recommendations seekho: li hui comic ko chhodi hui se upar rank karke.

Student $u$ ki `f` numbers ki row $p_u$, comic $i$ ki row $q_i$, score $p_u \cdot q_i$. **Lesson** $(u, i, j)$: $u$ ne $i$ li, $j$ chhodi. Lead $x = p_u \cdot q_i - p_u \cdot q_j$ ho to loss $-\log \sigma(x)$, $\sigma(x) = \frac{1}{1 + \exp(-x)}$, natural log. Lessons ek-ek karke kram mein lagte hain. $g = 1 - \sigma(x)$ lo:

$$p_u \leftarrow p_u + \text{rate} \cdot (g \, (q_i - q_j) - \text{reg} \cdot p_u)$$

$$q_i \leftarrow q_i + \text{rate} \cdot (g \, p_u - \text{reg} \cdot q_i), \quad q_j \leftarrow q_j + \text{rate} \cdot (-g \, p_u - \text{reg} \cdot q_j)$$

Saare right sides, $g$ bhi, is lesson se **pehle** ke numbers use karte hain.

**`learn_order(P, Q, lessons, rate, reg, took)` likho.** `lessons` ka shape `(s, 3)`, `took` `(students, comics)` shape ki 0/1 table. Ek pass. **Chaar cheezein return karo:**

1. naya `P`;
2. naya `Q`;
3. lessons ka mean loss, har ek uske move se theek **pehle**, bina penalty;
4. naye numbers se **order score**. Ek student ke liye `took` mein li aur chhodi comic ke har jode par: li wali ka score zyada ho to 1 point, scores ka farak zyada se zyada `0.000000001` ho to aadha, warna 0; value jodon ka mean. Score un students ka mean jinke paas kam se kam ek li aur ek chhodi comic ho; koi na ho to 0.5.

$x$ −1000 jitna chhota ya 1000 jitna bada ho sakta hai, aur loss tab bhi sahi ho. Inputs mat badalna.
