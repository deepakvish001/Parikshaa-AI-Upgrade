For each learner, find the signed distance to a logistic model's decision boundary, and the cheapest single-feature change that reaches it. A learner is a list $x$ of `d` features; $w$ and $b$ are known:

$$p = \frac{1}{1 + e^{-(w \cdot x + b)}}$$

A test is booked only when $p$ is at least the **cut** $q$, a number between 0 and 1 that need not be 0.5. All feature lists with $p = q$ form a flat **border**: a line for 2 features, a plane for 3.

1. **Distance:** the shortest straight distance from the learner to the border in feature space: positive when $p > q$, negative when $p < q$, 0 on the border.
2. **One feature:** if only one feature may change, which one reaches the border with the smallest change in size, and what must be added to it? It is the same feature for every learner. If several are equally good, take the **smallest index**, counted from 0.

**Write `cross_the_line(w, b, q, x)`.** `w` has shape `(d,)` and at least one weight is not 0, `b` and `q` are floats, `x` has shape `(n, d)`. **Return** the signed distances, shape `(n,)`; the index of the feature, a whole number; and what must be added to that feature, shape `(n,)`, with its sign. Do not change the inputs.
