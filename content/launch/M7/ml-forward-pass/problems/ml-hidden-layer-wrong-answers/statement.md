Repair a two-layer forward pass that must give prize shares for every size.

`X` `(n, d)`, hidden layer `W1` `(d, h)`, `b1` `(h,)`, output layer `W2` `(h, c)`, `b2` `(c,)`:

$$A = \text{ReLU}(X W_1 + b_1), \quad Z = A W_2 + b_2$$

**ReLU** keeps a positive number and makes a negative one 0.

$$P_{ik} = \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

where $j$ runs over all `c` prizes.

With one row and one hidden unit the answers are right. With other sizes the program sometimes stops with an error, sometimes prints wrong numbers without any error.

**Repair `dance_shares(X, W1, b1, W2, b2)`** so that it **returns the table $P$** of shape `(n, c)` for every size. Do not change the inputs.
