A tailor guesses how much cloth a kurta needs from the body measures of a customer. She has only a few old orders, so she cannot give any of them away for testing. Instead she tests each order in turn: hide **one** order, learn from all the others, guess the hidden one.

For a penalty $\lambda$ and a hidden row $i$, find the base $b$ and the weights $w$ that make this the smallest (the base pays no penalty, and the penalty is the same number, however many rows are left):

$$\sum_{j \ne i} (y_j - b - x_j \cdot w)^2 + \lambda \|w\|^2$$

Here $x_j$ is row $j$ of `X` (the measures of one order), $y_j$ is the cloth that order took, and $\|w\|^2$ is the sum of the squared weights.

The **miss** of row $i$ is $m_i = y_i - b - x_i \cdot w$, with this $b$ and $w$, which have never seen row $i$. For every penalty she wants two numbers:

$$\frac{1}{n} \sum_{i=1}^{n} m_i^2 \qquad \text{and} \qquad \max_i |m_i|$$

**Write `leave_one_out(X, y, lams)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, and `lams` holds `L` penalties. Return an array of shape `(L, 2)`: for each penalty, in the given order, the mean squared miss and the largest size of a miss. Do not change the inputs.

With 1,000 rows and 200 penalties there are 200,000 models to learn. There is no time to learn them one by one.

The program around your function reads the cases and prints the results.
