**Mix `k` models' numbers into one** estimate of each new household's monthly repayment (hundred rupees), for villages never seen.

**Write `blend_for_new_villages(trained, village, truth, said, said_new)`.** `trained` `(k, g)` of 0 and 1, `village` holds the numbers 1 to `g` of the `n` old rows, `truth` their true amounts, `said` `(n, k)`, `said_new` `(m, k)`: column `j` is model `j`. Return `m` numbers in the order of `said_new`. Cases are independent. Any method is welcome.

About the data:

- Old rows come from villages `1` to `g`; **new households live in villages no model or old row has seen.**
- Teams trained on whole villages. `trained[j][v]` is 1 when model `j` was trained with other households of village `v + 1`, else 0. When `g` is 16 or more, every model saw most villages; now and then one saw all. In every case at least three models have six or more unseen villages.
- The model best on old rows was one of the worst in new villages, where models often err in the same direction.
- Some models are too high or low by about the same amount for everyone.

Over all $N$ new households of all cases:

$$\text{score} = \sqrt{\frac{1}{N}\sum_{i=1}^{N}(\hat{y}_i - y_i)^2}$$

Accepted when $\text{score} \le 2.8$. True amounts spread about 10 around their mean.
