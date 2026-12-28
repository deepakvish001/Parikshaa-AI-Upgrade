A hostel warden guesses the electricity bill of a month from a few clues, such as rooms in use, fans and hot days. He has a list of penalties and does not know which one will work on months he has not seen. So he hides a part of the months, learns from the rest, and checks the guesses on the hidden part.

Every month belongs to one of `K` **folds**. For a penalty $\lambda$ and a fold $k$, learn from all months **outside** fold $k$: find the base $b$ and the weights $w$ that make this the smallest (the base pays no penalty):

$$\sum_{i \text{ not in } k} (y_i - b - x_i \cdot w)^2 + \lambda \|w\|^2$$

Here $x_i$ holds the clues of month $i$, $y_i$ is its bill, and $\|w\|^2$ is the sum of the squared weights.

Then $E_k$ is the mean squared miss of this model on the months **of** fold $k$. This gives `K` numbers for the penalty. Their plain mean is $M(\lambda)$, and their **standard error** is

$$S(\lambda) = \frac{1}{\sqrt{K}} \sqrt{\frac{1}{K - 1} \sum_{k=1}^{K} (E_k - M(\lambda))^2}$$

Now choose in two steps:

1. The **best** penalty has the smallest mean. Among all penalties whose mean is at most `0.000001` above the smallest, take the **largest** penalty.
2. The means shake a little, so a simpler model may be just as good. The **chosen** penalty is the largest one with $M(\lambda) \le M(\text{best}) + S(\text{best}) + 0.000001$.

**Write `pick_penalty(X, y, fold, lams)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, `fold` holds the fold number of each row, from 1 to `K`, and `lams` holds the `L` different penalties in **any** order. Return an array of shape `(L,)` with the means in the order of `lams`, then the best penalty, its standard error, and the chosen penalty. Do not change the inputs.

The program around your function reads the cases and prints the results.
