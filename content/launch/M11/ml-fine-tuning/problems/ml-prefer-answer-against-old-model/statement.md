A help desk model is tuned on pairs: for one question, one answer was picked and the other was not. There is no separate reward model. The **new** model is compared with a frozen copy of itself from before the tuning, the **old** model.

Both models have read both answers and given the log-probability of every token that is there. A mask says which places count: 1 for a token of the answer, 0 for the question and for the filling at the end. The numbers at places with mask 0 mean nothing.

The **gain** of an answer is the sum over its counted tokens:

$$\text{gain} = \sum_{j} \text{mask}_j \cdot (\text{new}_j - \text{old}_j)$$

For pair $i$ let $h_i$ be the gain of the picked answer minus the gain of the other one. With strength $\beta$ the loss of the pair is

$$l_i = -\log \sigma(\beta \cdot h_i), \quad \sigma(z) = \frac{1}{1 + \exp(-z)}$$

**Write `push_of_pairs(good_new, good_old, good_mask, bad_new, bad_old, bad_mask, beta)`.** All arrays have shape `(n, L)`: one row a pair, one column a place. Return

1. the mean of $l_i$ over the pairs,
2. an array of shape `(n,)` with the **push** of each pair, $-\frac{\partial l_i}{\partial h_i}$. It is the slope of the pair's own loss, not divided by `n`.

$\beta \cdot h_i$ can be in the thousands, on either side. An answer with no counted token has gain 0. Do not change the inputs.
