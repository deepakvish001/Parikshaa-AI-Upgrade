Train a multi-class classifier on measured mangoes and guess the kind, 1 to `K`, of new ones.

Each mango has `d` measurements, on very different scales (weight in grams, length in millimetres, sugar in percent, acid as a small share of the juice, and so on). An expert named each measured mango's kind, but on hard ones was sometimes wrong.

**Write `guess_kinds(X, kind, K, X_new)`.** `X` has shape `(n, d)`, `kind` shape `(n,)` with the expert's whole numbers from 1 to `K`, and `X_new` shape `(m, d)`. **Return an array of `m` whole numbers**: your guess for each new mango, in order. Do not change the inputs.

The chapter's model gives every kind $k$ a score and turns the scores into chances:

$$s_k = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k = \frac{e^{s_k}}{e^{s_1} + \dots + e^{s_K}}$$

How you find the bases and weights, or whether you use another model, is up to you.

**The bar:** the judge holds the answers of its own careful model on the same rows. The new mangoes were picked so that each is a **clear** case of its kind. A case passes when at least **90%** of your `m` answers match the judge's, and every case must pass. Always naming the most common kind does not reach the bar. The new mangoes need not be mixed like the measured ones; a case may have new mangoes mostly of one kind.
