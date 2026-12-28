Ek hostel mein comics ki shelf hai. Warden ko sirf itna pata hai ki kisne kaunsi comic li, aur kuch nahi. Shelf par chhodi hui comic naapasand nahi hai, ho sakta hai dekhi hi na ho. Isliye wo ye nahi poochhta ki "Meena ko ye kitni pasand hai?", bas ye ki "kya uske liye ye comic us comic se **pehle** aani chahiye?"

Student $u$ ke paas `f` numbers ki row $p_u$ hai, comic $i$ ke paas row $q_i$, aur score $p_u \cdot q_i$ hai. Ek **lesson** teen numbers $(u, i, j)$ hai: student $u$ ne $i$ li aur $j$ chhodi. Badhat $x = p_u \cdot q_i - p_u \cdot q_j$ ho to uska loss $-\log \sigma(x)$ hai, jahan $\sigma(x) = \frac{1}{1 + \exp(-x)}$ aur log natural hai. Har lesson teen rows ko hilata hai, ek ke baad ek, diye hue kram mein. Maano $g = 1 - \sigma(x)$. Tab

$$p_u \leftarrow p_u + \text{rate} \cdot (g \, (q_i - q_j) - \text{reg} \cdot p_u)$$

$$q_i \leftarrow q_i + \text{rate} \cdot (g \, p_u - \text{reg} \cdot q_i), \quad q_j \leftarrow q_j + \text{rate} \cdot (-g \, p_u - \text{reg} \cdot q_j)$$

Saari right sides, $g$ bhi, is lesson se **pehle** ke numbers lete hain.

**`learn_order(P, Q, lessons, rate, reg, took)` likho.** `lessons` ka shape `(s, 3)` hai, aur `took` 0 aur 1 ki table hai jiska shape `(students, comics)` hai. Lessons se ek baar guzro. Chaar cheezein return karo:

1. naya `P`,
2. naya `Q`,
3. lessons ka mean loss, har ek apne hilne se theek **pehle** naapa hua, bina penalty ke,
4. naye numbers ke saath **order score**. Ek student ke liye `took` mein li hui aur chhodi hui comic ka har pair dekho: li hui ka score bada ho to 1 point, dono scores mein farq zyada se zyada `0.000000001` ho to aadha point, warna 0. Student ki value in pairs ka mean hai. Order score un students ka mean hai jinki kam se kam ek li hui aur ek chhodi hui comic ho; koi na ho to 0.5.

Badhat $x$ −1000 jitni chhoti ya 1000 jitni badi ho sakti hai, aur loss tab bhi sahi hona chahiye. Inputs ko mat badalna.
