Har learning rate ke liye batao gradient descent kaisa behave karta hai aur `k` steps baad ki position do.

Loss hai

$$f(x) = a (x - c)^2$$

jiska bottom $c$ par hai aur $a > 0$. `start` se har step:

$$x_{\text{new}} = x - \text{rate} \cdot f'(x)$$

Bottom se alag start par har step ek hi kaam karta hai:

- `crawls`: same side, bottom tak doori apne dasve hisse se kam ghatti hai.
- `glides`: same side, doori dasve hisse ya zyada ghatti hai.
- `lands`: ek step me theek bottom par.
- `bounces`: side badalti hai aur doori ghatti hai.
- `swings`: side badalti hai aur doori wahi rehti hai.
- `escapes`: side badalti hai aur doori badhti hai.

Naam sirf `a` aur rate par depend karta hai, to `start` bottom hi ho tab bhi do. `0.000000001` se kam farak wale numbers barabar.

**`try_rates(a, c, start, rates, k)` likho.** `rates` 1-D float array hai, `k` poora number jo bada ho sakta hai.

**`rates` jitni lambi do cheezein return karo:** naamon ki list, aur theek `k` steps baad ki positions $x$ ka float array. `c` se `1000000` se zyada door position ki jagah `np.inf`. Bottom par start har rate par wahin rehta hai. Aas paas ka program cases padhta hai aur results print karta hai.
