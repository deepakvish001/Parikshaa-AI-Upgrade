A buyer at the mandi wants to know how sweet a mango is without cutting it. A small lamp shines on the mango in `d` colours, one after another, and a sensor writes how much light comes back: `d` numbers a mango.

To learn the link he may cut only a few. So there are `n` cut mangoes, with their light numbers and their measured sweetness, and `m` whole ones with light numbers only. There are about as many colours as in a paint shop and hardly any cut mangoes. The sweetness meter is not exact, many colours say nearly the same thing, and a colour may even be stuck on one number.

His son found weights for the colours that give the sweetness of every cut mango **exactly**. On whole mangoes his guesses were often no better than saying the same number for all.

**Write `guess_sweetness(light, sweet, fresh)`.** `light` is an `(n, d)` float array, `sweet` holds the `n` measured values, and `fresh` is the `(m, d)` array of the whole mangoes. Return `m` numbers: the sweetness you expect.

With your numbers $\hat y_i$, the measured values $y_i$ of the whole mangoes and their mean $\bar y$, the error of a case is

$$R = \sqrt{\frac{\sum_{i=1}^{m} (\hat y_i - y_i)^2}{\sum_{i=1}^{m} (y_i - \bar y)^2}}$$

Saying one fixed number for all gives $R \ge 1$. **The bar: the mean of $R$ over the cases of a file is at most `0.42`.** Any method is allowed, and your output need not match the one shown. Every case is another lamp and another kind of mango.

The program around your function reads the cases and prints your numbers.
