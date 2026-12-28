Ek coach har relay team ka finish time guess karta hai. Squared miss zero ke paas smooth hai, lekin ek ajeeb race use bahut bada bana deti hai. Plain miss shaant rehta hai, lekin zero par uska kona teekha hai. Ye loss chhote misses ke liye square leta hai aur bade misses ke liye seedhi line.

Miss $e_i = \text{guess}_i - \text{target}_i$ hai. Har item ki apni **limit** $d_i$ hai, jahan curve line ban jaata hai.

Agar $|e_i| \le d_i$ ho to cost hai

$$\frac{e_i^2}{2}$$

aur agar $|e_i| > d_i$ ho to

$$d_i \cdot \left(|e_i| - \frac{d_i}{2}\right)$$

Batch ka loss `n` costs ka simple mean hai.

**`bending_bill(guess, target, limit)` likho.** Teeno `(n,)` shape ke float arrays hain. Do cheezein return karo: mean loss, aur `(n,)` shape ka array jisme har guess ke liye us mean ka **slope** ho. Slope batata hai ki sirf ye ek guess thoda badhe to mean loss kitni tezi se badhta hai:

$$\text{slope}_i = \frac{\partial\,\text{mean}}{\partial\,\text{guess}_i}$$

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
