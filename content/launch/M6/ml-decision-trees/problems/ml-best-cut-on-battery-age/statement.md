A scooter shop wants one question at its door: "is your battery at most ... months old?" The answer should tell as much as it can about the fault. The shop has old records: the battery age of each scooter and which of `k` faults it had.

A cut sends every scooter with `age <= cut` to the left group and the others to the right. A group in which fault $c$ has the share $p_c$ is mixed by

$$\text{mix} = 1 - \sum_{c} p_c^2$$

and a cut that makes groups of $n_L$ and $n_R$ scooters out of $n$ has the score

$$\text{score} = \frac{n_L}{n} \cdot \text{mix}_L + \frac{n_R}{n} \cdot \text{mix}_R$$

where $\text{mix}_L$ and $\text{mix}_R$ are the mixes of the left and the right group. Smaller is better. Only these cuts are allowed:

- the cut is exactly halfway between two **different** ages that are neighbours when the ages are put in order;
- each of the two groups has at least `min_part` scooters.

**Write `best_cut(age, fault, k, min_part)`.** `age` is a 1-D float array and `fault` a 1-D integer array with values from 0 to `k - 1`. Return the allowed cut with the smallest score, and that score. Scores within `1e-9` of the smallest one count as equal to it; among these return the **smallest cut**. If no cut is allowed, return `-1` and the mix of the whole shop. Do not change the inputs.

The program around your function reads the cases and prints the results.
