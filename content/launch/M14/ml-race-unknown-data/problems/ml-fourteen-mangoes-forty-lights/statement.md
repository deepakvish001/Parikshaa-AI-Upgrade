Predict the sweetness of whole mangoes from how much light of `d` colours comes back, learning from very few cut mangoes.

**Write `guess_sweetness(light, sweet, fresh)`.** `light` is an `(n, d)` float array of cut mangoes, `sweet` their `n` measured sweetness values, `fresh` `(m, d)` the whole mangoes. Return `m` expected sweetness values.

About the data: there are about as many colours as in a paint shop and hardly any cut mangoes. The meter is not exact, many colours say nearly the same thing, and a colour may even be stuck on one number. Weights that fit every cut mango **exactly** were often no better on whole mangoes than one fixed number.

With your $\hat y_i$, true values $y_i$ of the whole mangoes and their mean $\bar y$:

$$R = \sqrt{\frac{\sum_{i=1}^{m} (\hat y_i - y_i)^2}{\sum_{i=1}^{m} (y_i - \bar y)^2}}$$

One fixed number for all gives $R \ge 1$. **The bar: the mean of $R$ over the cases of a file is at most `0.42`.** Any method is allowed; your output need not match the one shown. Every case is another lamp and mango kind.
