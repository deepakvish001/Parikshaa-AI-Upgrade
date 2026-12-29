**Find the bug** in a training loop that takes one step per `group` of small batches (**plates**). The promise:

> The weights after every step are the ones that the big batch, all rows of the group at once, would give.

The model is $\hat{y} = X w$ with mean squared loss. For a batch $B$ the step is

$$w \leftarrow w - \text{rate} \cdot \frac{2}{|B|} \sum_{i \in B} (x_i^\top w - y_i)\, x_i$$

Rows come in order in every epoch, plate by plate. Plates may differ in size. An epoch with $m$ plates has $\lceil m / \text{group} \rceil$ groups: the last may have fewer plates, and is a big batch like any other. Every epoch begins a new group.

The starter holds `train`. The reports:

- Four runs with 8 plates of 16 rows and `group` 4 agree with the big batch in every decimal, after any number of epochs.
- The run of sample 1 prints 0.6. The big batch gives 0.4.
- In sample 2, `w` is right after the first group of the first epoch, but at the end of that epoch it is still 1. The big batch gives 2.5.

`mean_slope` has been checked and is right. **Repair `train(w, X, y, sizes, group, rate, epochs)`** so the promise holds for every run. `sizes` holds the number of rows on each plate. Return the final weights and do not change the inputs.
