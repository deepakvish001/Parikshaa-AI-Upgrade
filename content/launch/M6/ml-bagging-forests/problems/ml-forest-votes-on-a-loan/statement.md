Combine the class chances of many trees in two ways: by votes and by mean.

For each loan, each tree gives one chance per class, adding up to 1 (for example 0.7, 0.2, 0.1).

- **By votes.** Each tree votes for the class with its own largest chance. The class with most votes wins.
- **By the mean.** For each class $c$ take the mean of its chance over all $T$ trees. The largest mean wins.

$$m_{c} = \frac{1}{T} \sum_{t=1}^{T} p_{t,c}$$

Here $p_{t,c}$ is the chance tree $t$ gives class $c$ for this loan.

**Write `forest_votes(proba)`.** `proba` is a float array of shape `(trees, loans, classes)`. **Return three 1-D arrays**, one value per loan: the class by votes, the class by mean, and the mean chance of that second class. Classes are numbered from 0.

Every tie goes to the **smallest** class number: inside one tree, between vote counts, and between means. Two means closer than `1e-9` are equal. Do not change the input.
