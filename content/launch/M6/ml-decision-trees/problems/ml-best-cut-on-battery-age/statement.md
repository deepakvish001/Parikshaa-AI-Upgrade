Find the age threshold that best separates the faults of old scooters, using Gini impurity.

A cut sends every scooter with `age <= cut` left and the others right. A group where fault $c$ has share $p_c$ is mixed by

$$\text{mix} = 1 - \sum_{c} p_c^2$$

and a cut making groups of $n_L$ and $n_R$ out of $n$ has

$$\text{score} = \frac{n_L}{n} \cdot \text{mix}_L + \frac{n_R}{n} \cdot \text{mix}_R$$

where $\text{mix}_L$, $\text{mix}_R$ are the left and right mixes. Smaller is better. Only these cuts are allowed:

- exactly halfway between two **different** neighbouring ages in sorted order;
- each group has at least `min_part` scooters.

**Write `best_cut(age, fault, k, min_part)`.** `age` is a 1-D float array, `fault` a 1-D integer array with values 0 to `k - 1`. **Return the allowed cut with the smallest score, and that score.** Scores within `1e-9` of the smallest are equal; among these return the **smallest cut**. If no cut is allowed, return `-1` and the mix of the whole shop. Do not change the inputs.
