The sliding door of a bank in Indore has `d` sensors. At every moment each sensor gives a whole number, its **reading**. One neuron has to turn the readings into a plain yes or no.

First the neuron makes its score $z$. It multiplies each reading $x_j$ by a weight $w_j$, adds the products and adds a fixed number $b$, the bias:

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Then comes a new part, the **step**. It looks only at the side of zero on which the score lies: it gives `1` (open) when $z \ge 0$ and `0` (stay shut) when $z < 0$. A rule like this, used on the score, is called the neuron's **activation**.

**Write `door_opens(X, w, b)`.** `X` has shape `(n, d)`, one row for each moment. `w` has shape `(d,)` and `b` is one number. All of them are whole numbers. Return two things: an array with shape `(n,)` that holds `1` or `0` for each moment, and how many times the door opened.

The program around your function reads the cases and prints the results.
