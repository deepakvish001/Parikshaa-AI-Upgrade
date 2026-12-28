A **neuron** is the smallest part of a neural network. It takes a few numbers and turns them into one. Each number has its own **weight**, which says how much that number matters. The neuron multiplies every number by its weight, adds the results, and at the end adds one more fixed number, the **bias**.

At a dance contest in Nashik, judge Meenal uses the same rule for her score cards. For one card with marks $x_1, \dots, x_d$:

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Here $d$ is how many marks a card has, $w_j$ is the weight of mark number $j$, $b$ is the bias and $z$ is the total of the card. A weight can be negative: then that mark pulls the total down.

**Write `card_totals(X, w, b)`.** `X` is an array of whole numbers with shape `(n, d)`, one row for each card. `w` is a float array with shape `(d,)` and `b` is a float. Return an array with shape `(n,)`: the total of each card, in the order of the rows.

The program around your function reads the cases and prints the totals.
