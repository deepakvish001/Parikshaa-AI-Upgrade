A village bank wants to know how many hundred rupees a household can pay back each month. `k` teams have each built a model for it. All models have spoken about the same `n` old households, whose true amounts are known by now, and about `m` new households.

**Mix the models into one number for every new household.**

What the bank can tell you about its data:

- Every household belongs to a village. The old rows come from villages `1` to `g`. **The new households live in villages that no model and no old row has ever seen.**
- Every team trained on whole villages. The table `trained` says which: `trained[j][v]` is 1 when model `j` was trained with other households of village `v + 1`, and 0 when it had never seen that village. Where `g` is 16 or more, every model had seen most villages; now and then a model has seen all of them. In every case at least three models have six or more villages that they never saw.
- Last year the bank took the model with the smallest error on the old rows. In the new villages it was one of the worst, and often other models were wrong there in the same direction.
- Some models say too much, or too little, by about the same amount for everybody.

The score of a file is the root of the mean squared error over all new households of all its cases together, $N$ of them, with $\hat{y}_i$ your number and $y_i$ the true one:

$$\text{score} = \sqrt{\frac{1}{N}\sum_{i=1}^{N}(\hat{y}_i - y_i)^2}$$

The file is accepted when $\text{score} \le 2.8$. For comparison: true amounts spread by about 10 around their mean.

**Write `blend_for_new_villages(trained, village, truth, said, said_new)`.** `trained` is a `(k, g)` array of 0 and 1, `village` holds the numbers 1 to `g` of the `n` old rows, `truth` their true amounts, `said` is `(n, k)` and `said_new` is `(m, k)`: column `j` belongs to model `j`. Return `m` numbers in the order of `said_new`. The cases have nothing to do with each other. Any method is welcome.
