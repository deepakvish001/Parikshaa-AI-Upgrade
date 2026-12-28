An office knows some readings of many farms: rain, soil, distance to the canal and so on, each from 0 to 100. Some readings are missing (`nan`). For the **training farms** it also knows this season's yield. For other farms it wants a prediction.

**Write `predict_yield(X, y, X_new)`.** `X` has shape `(n, p)`, `y` has length `n`, `X_new` has shape `(m, p)`; both tables may hold `nan`. Return `m` predicted yields. How you do it is your choice.

What is known about the farms:

- In each district the true yield follows a fixed set of yes/no questions of the kind "is this reading above that line?". The answers decide the yield **together**: which question matters next depends on the answer before it. Not every reading matters.
- A missing reading is not an accident: in the hidden rule, farms without that reading all behave like one of the two sides.
- One season's `y` is the true yield plus luck of the weather, about 6 up or down (normal, standard deviation 6). So a prediction that copies single farms also copies their luck.
- District `0` is for practice: only 8 to 40 training farms, and no luck in `y`. All other districts have 600 training farms or more.

**When is it accepted?** The judge knows the **true** yield $r_i$ of the new farms, without luck. In every case the mean absolute error must reach the bar:

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 2.8$$

One value for all farms gets about 12, one single question about 6.5, and a tree that goes on until every training farm is alone about 5. A careful solution stays near 1. Use no random numbers without a fixed seed.
