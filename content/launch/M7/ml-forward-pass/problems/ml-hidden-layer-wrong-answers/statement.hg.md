Do layer ka forward pass theek karo jo har size par prize ke hisse de.

`X` `(n, d)`, hidden layer `W1` `(d, h)`, `b1` `(h,)`, output layer `W2` `(h, c)`, `b2` `(c,)`:

$$A = \text{ReLU}(X W_1 + b_1), \quad Z = A W_2 + b_2$$

**ReLU** positive number rakhta hai aur negative ko 0 banata hai.

$$P_{ik} = \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

jahan $j$ saare `c` prizes par chalta hai.

Ek row aur ek hidden unit par jawab sahi. Doosre sizes par program kabhi error se rukta hai, kabhi bina error galat numbers print karta hai.

**`dance_shares(X, W1, b1, W2, b2)` theek karo** taaki har size par `(n, c)` shape ki **table $P$ return kare**. Inputs mat badalna.
