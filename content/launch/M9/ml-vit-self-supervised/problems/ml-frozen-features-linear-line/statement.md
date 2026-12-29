Train only a **linear classifier** on features from a frozen model, and classify unseen photos.

For each photo you get `D` features. The classifier has weights `W` `(D, K)` and offsets `b`:

$$\hat{c}(x) = \arg\max_{k} \; (x W + b)_k$$

**Write `probe(train, labels, unseen, classes)`.** `train` `(n, D)`, `labels` `(n,)` with classes `0` to `K - 1`, `unseen` `(m, D)`, `classes` is `K`. Return `m` class numbers in order.

**Bar:** in **every case at least 90 out of 100** unseen photos must be right: with `r` right, `10 · r ≥ 9 · m`.

About the data:

- Features are raw: one column may be around 0.01 and the next around 50000, and a column may be constant.
- Some columns move together strongly for reasons unrelated to the crop.
- Every class appears in `labels`, some rarely. The unseen mix may differ: only one photo, or all one crop.
