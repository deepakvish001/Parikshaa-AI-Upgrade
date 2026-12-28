For the science fair a school class measured mangoes of `K` kinds, numbered 1 to `K`. Each mango has `d` measurements: weight in grams, length in millimetres, sugar in percent, acid as a small share of the juice, and so on. An expert said the kind of each measured mango, but on hard ones the expert was sometimes wrong.

**Write `guess_kinds(X, kind, K, X_new)`.** `X` has shape `(n, d)` with the measured mangoes, one row each. `kind` has shape `(n,)` and holds the expert's words, whole numbers from 1 to `K`. `X_new` has shape `(m, d)` with new mangoes, measured the same way. Return an array of `m` whole numbers: your guess of the kind of each new mango, in the same order. Do not change the inputs.

A model that fits this data gives every kind $k$ a **score** that is a base plus a weighted sum of the measurements, and turns the scores into chances that add up to 1:

$$s_k = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k = \frac{e^{s_k}}{e^{s_1} + \dots + e^{s_K}}$$

The better the bases and weights, the larger the chances of the kinds the expert named. How you find them is up to you.

**This is a "reach the bar" problem.** The judge trained its own careful model on the same rows and holds its answers for the new mangoes. The new mangoes were picked so that each one is a **clear** case of its kind. You pass a case when at least **90%** of your `m` answers are the same as the judge's, and every case must pass. Always naming the most common kind does not reach the bar.

Do not count on this: the new mangoes need not be mixed like the measured ones. A case may have new mangoes mostly of one kind.
