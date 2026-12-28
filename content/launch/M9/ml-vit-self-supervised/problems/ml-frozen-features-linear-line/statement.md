A large model has learned from unlabelled satellite photos. Now it is **frozen**: nobody changes it. For every field photo it gives a row of `D` numbers, the **features**. To see how much these features know about crops, people train the smallest thing possible on top of them: a **linear classifier**. This test is called a linear probe.

A linear classifier has a weight table `W` with shape `(D, K)` and `K` offsets `b`. It names the class with the largest score:

$$\hat{c}(x) = \arg\max_{k} \; (x W + b)_k$$

You get `n` photos with their crop, a number from 0 to `K - 1`, and `m` unseen photos without it. Name the crop of every unseen photo.

**Write `probe(train, labels, unseen, classes)`.** `train` has shape `(n, D)`, `labels` has shape `(n,)`, `unseen` has shape `(m, D)` and `classes` is `K`. Return `m` whole numbers, the class of each unseen photo in order.

**Your bar.** There is no single right program here. The judge knows the right crops and counts. An answer is accepted when in **every case at least 90 out of 100** unseen photos get the right class: with `r` right ones, `10 · r ≥ 9 · m`. A linear classifier that is trained well gets nearly all of them.

What is known about the data:

- The features are as the frozen model made them. One column may live around 0.01 and the next around 50000, and a column may hold the same value in every photo.
- Some columns move together strongly, for reasons such as the light of the day that have nothing to do with the crop.
- Every class appears in `labels`, but some may be rare. The unseen photos can have another mix: there may be only one of them, or all may show one crop.
