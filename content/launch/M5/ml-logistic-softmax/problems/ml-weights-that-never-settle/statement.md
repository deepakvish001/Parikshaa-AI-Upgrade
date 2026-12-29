Decide **exactly** whether logistic regression without a base has one best weight vector, many, or none, and find the floor of its loss.

Each match has two whole numbers, how many **more** practice days and how many **more** kilos the home team had than the guests (both may be negative), and 1 for a home win, 0 for a loss. With weights $w = (w_1, w_2)$ and numbers $x = (x_1, x_2)$ the chance of a home win is $\frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2)}}$. The loss is the sum of $-\log$ of the chance given to what really happened (natural logarithm):

$$L(w) = \sum_{\text{won}} \log(1 + e^{-(w \cdot x)}) + \sum_{\text{lost}} \log(1 + e^{w \cdot x})$$

The word is:

- `one`: exactly one $w$ has the smallest loss.
- `many`: more than one $w$ reaches the smallest loss.
- `never`: no $w$ reaches the smallest loss. For every $w$ there is a better one.

The **floor** is the largest number that $L(w)$ never goes below. For `one` and `many` it is the smallest loss; for `never` the loss comes as close to it as you like without reaching it.

**Write `settle(D, won)`.** `D` is an integer array of shape `(n, 2)`, `won` has shape `(n,)` with 0 and 1. **Return the word and the floor.** Do not change the inputs.

The starter has a function `lowest_loss(U)`. `U` is a **float** array with one or two columns, one row $u$ per match. It returns the smallest value of the sum of $\log(1 + e^{-(u \cdot w)})$ over the rows. It is right **only** when exactly one best $w$ exists for these rows and columns; otherwise it may return a wrong number or stop with an error. In some tests one single unit in one number changes the word.
