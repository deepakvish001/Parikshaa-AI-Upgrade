Predict yields of new farms from readings and this season's yields of training farms. Each reading is from 0 to 100; some are missing (`nan`).

**Write `predict_yield(X, y, X_new)`.** `X` has shape `(n, p)`, `y` length `n`, `X_new` shape `(m, p)`; both tables may hold `nan`. **Return `m` predicted yields.** How you do it is your choice.

- In each district the true yield follows a fixed set of yes/no questions like "is this reading above that line?". They act **together**: which question matters next depends on the answer before. Not every reading matters.
- A missing reading is not an accident: in the hidden rule, farms without it all behave like one of the two sides.
- One season's `y` is the true yield plus luck, about 6 up or down (normal, standard deviation 6). A prediction that copies single farms copies their luck too.
- District `0` is for practice: 8 to 40 training farms, no luck. All other districts have 600 or more.

**Acceptance:** with true yield $r_i$ (no luck) of the new farms, every case must satisfy

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 2.8$$

One value for all farms gets about 12, one question about 7, and a tree grown until every training farm is alone about 5. A careful solution stays near 1. Use no random numbers without a fixed seed.
