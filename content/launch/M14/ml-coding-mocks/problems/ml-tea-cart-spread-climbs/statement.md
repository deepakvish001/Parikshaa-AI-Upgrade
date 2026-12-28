**Interviewer:** "You have about twenty minutes for this one. A campus has `k` tea carts and `n` benches, all at whole-metre places. I wrote a program that moves the carts closer to the benches. It runs without an error, but its answers are wrong. Find out why and repair it."

This is what one round **should** do, in this order:

1. Every bench picks its nearest cart. Squared distances that differ by at most `1e-9` count as equal, and then the smaller cart number wins. The ready function `nearest` does this and is right.
2. Every cart moves to the mean place of the benches that picked it **in this round**. A cart picked by nobody stays where it is.
3. Write down the **spread**: the mean, over all benches, of the squared distance from a bench to the new place of the cart it picked.

$$\text{spread} = \frac{1}{n}\sum_{i=1}^{n} \|x_i - c_{a_i}\|^2$$

Here $x_i$ is bench $i$, $a_i$ is the cart it picked and $c_{a_i}$ is that cart's place.

"The spread can never go up from one round to the next. In my program it sometimes does. There is more than one fault."

**Repair `settle_carts(points, start, rounds)`.** `points` has shape `(n, d)`, `start` has shape `(k, d)`, and both hold whole numbers. Return the picks of the last round, the final places of the carts, and the list of `rounds` spreads. Do not change the inputs.

The starter holds the whole broken program.
