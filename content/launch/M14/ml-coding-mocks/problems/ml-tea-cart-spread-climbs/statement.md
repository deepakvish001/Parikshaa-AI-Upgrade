Repair `settle_carts(points, start, rounds)`, a k-means loop that moves tea carts closer to benches. It runs without error but gives wrong answers: the spread sometimes rises between rounds, which should never happen. There is more than one fault.

**One round, in this order:**

1. Every bench picks its nearest cart. Squared distances within `1e-9` are equal; smaller cart number wins. The ready function `nearest` does this and is right.
2. Every cart moves to the mean of the benches that picked it **in this round**. A cart nobody picked stays.
3. Record the **spread**:

$$\text{spread} = \frac{1}{n}\sum_{i=1}^{n} \|x_i - c_{a_i}\|^2$$

$x_i$ is bench $i$, $a_i$ its pick, $c_{a_i}$ that cart's new place.

`points` `(n, d)` and `start` `(k, d)` hold whole numbers. **Return the picks of the last round, the final cart places, and the list of `rounds` spreads.** Do not change the inputs.
