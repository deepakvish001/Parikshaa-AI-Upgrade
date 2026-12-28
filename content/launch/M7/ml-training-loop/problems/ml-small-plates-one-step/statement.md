**Find the bug.** A big batch does not fit into memory. So its rows are served on small **plates**, one plate after another, and the weights take one step per `group` of plates. The promise is that nobody can tell the difference:

> The weights after every step are the ones that the big batch, all rows of the group at once, would give.

The model is $\hat{y} = X w$ with the mean squared loss. For a batch $B$ of rows the step is

$$w \leftarrow w - \text{rate} \cdot \frac{2}{|B|} \sum_{i \in B} (x_i^\top w - y_i)\, x_i$$

The rows come in order in every epoch, plate by plate. Plates may have different sizes. An epoch with $m$ plates has $\lceil m / \text{group} \rceil$ groups: the last group may have fewer plates, and it is a big batch like any other. Every epoch begins with a new group.

The starter holds the program `train`. These reports came in:

- Four runs with 8 plates of 16 rows and `group` 4 agree with the big batch in every decimal, after any number of epochs.
- The run of sample 1 prints 0.6. The big batch gives 0.4.
- In the run of sample 2, `w` is right after the first group of the first epoch, but at the end of that epoch it is still 1. The big batch gives 2.5 there.

`mean_slope` has been checked and is right. **Repair `train(w, X, y, sizes, group, rate, epochs)`** so that the promise holds for every run. `sizes` holds the number of rows on each plate. Return the final weights and do not change the inputs.
