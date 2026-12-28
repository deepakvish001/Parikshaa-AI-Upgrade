In a village kabaddi league every match is noted from the side of the home team, with two whole numbers: how many **more** practice days it had than the guests, and how many **more** kilos its team weighs. Both may be negative. The third number is 1 when the home team won and 0 when it lost.

The model has two weights $w = (w_1, w_2)$ and **no base**, because two equal teams should have equal chances. For a match with the numbers $x = (x_1, x_2)$ the chance of a home win is $\frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2)}}$. The loss of $w$ is the sum over all matches of $-\log$ of the chance given to what really happened (natural logarithm):

$$L(w) = \sum_{\text{won}} \log(1 + e^{-(w \cdot x)}) + \sum_{\text{lost}} \log(1 + e^{w \cdot x})$$

The league's program looks for the $w$ with the smallest loss. For some leagues its weights settle after a few rounds. For others they grow and grow, and the loss still creeps down. Find out which it is, **exactly**:

- `one`: there is exactly one $w$ with the smallest loss.
- `many`: more than one $w$ reaches the smallest loss.
- `never`: no $w$ reaches the smallest loss. For every $w$ there is another one that is better.

In all three cases also find the **floor**: the largest number that $L(w)$ never goes below. For `one` and `many` it is the smallest loss itself. For `never` the loss comes as close to it as you like, but does not reach it.

**Write `settle(D, won)`.** `D` is an integer array of shape `(n, 2)` and `won` has shape `(n,)` with 0 and 1. Return the word and the floor. Do not change the inputs.

The starter has a ready function `lowest_loss(U)`. `U` is a **float** array with one or two columns, one row $u$ for each match. It returns the smallest value of the sum of $\log(1 + e^{-(u \cdot w)})$ over the rows. It is right **only** when exactly one best $w$ exists for these rows and columns; when not, it may return a wrong number or stop with an error.

The tests hold leagues in which one single unit in one number changes the word.
