A nursery gave a new compost to one bed of chilli seedlings and nothing to the other bed. After a month the heights are measured in whole millimetres. The averages differ, but would they differ this much by pure luck?

Suppose the compost does nothing. Then the same $N = n_a + n_b$ plants could have been put into the two beds in any way, with $n_a$ plants in the first bed, and every such split would be equally likely. Every plant is a plant of its own: two plants of equal height still count as two different plants.

For a split, the **gap** is the distance between the two average heights, whichever is larger:

$$\text{gap} = \left| \frac{\text{sum of bed 1}}{n_a} - \frac{\text{sum of bed 2}}{n_b} \right|$$

**Write `lucky_gap(a, b)`.** `a` and `b` are 1-D integer arrays, the heights in the two real beds. Return two numbers: how many splits have a gap **at least as large as** the real one (the real split is one of them), and that count divided by the number of all splits. The count must be exact: a gap that is equal to the real one counts. Do not change the inputs.

The program around your function reads the cases and prints the results.
