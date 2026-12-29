Huber loss (chhote misses ke liye square, bade ke liye seedhi line) aur uske slopes nikaalo.

**`bending_bill(guess, target, limit)` likho.** Teeno `(n,)` shape ke float arrays hain.

- Miss $e_i = \text{guess}_i - \text{target}_i$ hai.
- `limit` har item ko apna $d_i$ deta hai, jahan curve line ban jaata hai.

Agar $|e_i| \le d_i$ ho to cost hai

$$\frac{e_i^2}{2}$$

aur agar $|e_i| > d_i$ ho to

$$d_i \cdot \left(|e_i| - \frac{d_i}{2}\right)$$

Batch ka loss `n` costs ka simple mean hai.

**Return karo** mean loss, aur `(n,)` shape ka array jisme har guess ke liye us mean ka **slope** ho. Slope batata hai ki sirf ye ek guess thoda badhe to mean loss kitni tezi se badhta hai:

$$\text{slope}_i = \frac{\partial\,\text{mean}}{\partial\,\text{guess}_i}$$

Inputs ko mat badalna.
