Wo ek sawaal "kya column `c` zyada se zyada `h` hai?" dhundho jo bills ka spread sabse zyada ghataaye.

**`best_question(x, y, leaf)` likho.** `x` float array `(n, d)` hai, `y` mein `n` bills. Mean $\bar{y}$ wale $m$ bills ke group ka spread:

$$\text{Var} = \frac{1}{m} \sum_{i} (y_i - \bar{y})^2$$

Haan wale ghar baayein ($n_L$) jaate hain, baaki daayein ($n_R$):

$$\text{fall} = \text{Var}(\text{all}) - \frac{n_L}{n} \text{Var}(\text{left}) - \frac{n_R}{n} \text{Var}(\text{right})$$

Sawaal tab allowed hai jab:

- `h`, sorted column `c` ki do paas-paas ki **alag** values ke theek beech ho;
- dono taraf kam se kam `leaf` ghar jaayein.

Best allowed sawaal ka **column (0 se), threshold `h` aur fall return karo**. Sabse bade se `0.0000001` tak neeche wale falls barabar; tab sabse chhota column, phir sabse chhota `h`. Koi allowed na ho, ya sabse bada fall `0.0000001` se upar na ho, to `-1, 0.0, 0.0` return karo. Inputs ko mat badalna.
