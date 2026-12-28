Judge Farida Merchant in Kota uses a small network to turn a dancer's measurements into shares for the prizes. The program in the editor is meant to do this, but it is broken.

`X` has shape `(n, d)`, one row per dancer. The hidden layer has `W1` of shape `(d, h)` and `b1` of shape `(h,)`. The output layer has `W2` of shape `(h, c)` and `b2` of shape `(c,)`. The rule is

$$A = \text{ReLU}(X W_1 + b_1), \quad Z = A W_2 + b_2$$

**ReLU** keeps a positive number and turns a negative one into 0. Here $A$ is the table of hidden values and $Z$ the table of prize scores. The share of prize $k$ for dancer $i$ is

$$P_{ik} = \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

where $j$ runs over all `c` prizes.

What people see: with one dancer and one hidden unit the answers are right. With other sizes the program sometimes stops with an error. Sometimes it prints numbers without any error, but they are wrong.

**Repair `dance_shares(X, W1, b1, W2, b2)`** so that it returns the table $P$ of shape `(n, c)` for every size. Do not change the inputs.

The program around your function reads the cases and prints the results.
