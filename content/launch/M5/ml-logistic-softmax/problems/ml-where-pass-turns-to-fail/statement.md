A driving school has a model for the chance that a learner passes the licence test. A learner is a list $x$ of `d` features, such as hours on the road. The weights $w$ and the constant $b$ are known:

$$p = \frac{1}{1 + e^{-(w \cdot x + b)}}$$

Here $w \cdot x$ is the sum of weight times feature. The school books the test only when $p$ is at least the **cut** $q$, a number between 0 and 1 that need not be 0.5. All feature lists with $p = q$ exactly form a flat **border**: a line for 2 features, a plane for 3.

For every learner the school asks two things.

1. How far is the learner from the border? This is the shortest straight distance in the space of the features: positive when $p > q$, negative when $p < q$, 0 on the border.
2. If only **one** feature may change, which one reaches the border with the smallest change in size, and what must be added to it? It turns out to be the same feature for every learner. If several features are equally good, take the one with the **smallest index**, counted from 0.

**Write `cross_the_line(w, b, q, x)`.** `w` has shape `(d,)` and at least one weight is not 0, `b` and `q` are floats, and `x` has shape `(n, d)`, one row for each learner. Return the signed distances, shape `(n,)`; the index of the feature, a whole number; and what must be added to that feature, shape `(n,)`, with its sign. Do not change the inputs.

The program around your function reads the cases and prints the results.
