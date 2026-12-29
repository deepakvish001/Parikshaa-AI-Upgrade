Points `(x, y)` par sabse achhi fit hone wali line ka slope aur height nikaalo.

Line hai

$$\hat y = \text{height} + \text{slope} \cdot x$$

Point ka **miss** $y - \hat y$ hai. Best line me squared misses ka jod sabse chhota hota hai:

$$L(\text{slope}, \text{height}) = \sum_{i=1}^{n} (y_i - \text{height} - \text{slope} \cdot x_i)^2$$

Best line par slope ya height ka koi chhota badlav $L$ ko kam nahi kar sakta. Isse do unknowns ki do equations banti hain jinka chhota sa solution hai; pehle kaagaz par nikaalo.

**`cloth_line(x, y)` likho.** `x` aur `y` same lambai `n` ke 1-D float arrays hain.

**`slope` aur `height` return karo.** Agar **`x` ki saari values barabar** hon to kai lines barabar achhi hain: flat wali do, slope `0` aur uski best height.

`x` ki values badi aur paas paas ho sakti hain, jaise 100000.1, 100000.2 aur 100000.4; formula ko wahan bhi digits bachane hain. Aas paas ka program cases padhta hai aur results print karta hai.
