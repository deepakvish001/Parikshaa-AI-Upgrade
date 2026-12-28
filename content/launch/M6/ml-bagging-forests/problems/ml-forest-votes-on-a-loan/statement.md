A loan desk asks many decision trees about every loan. For each loan, each tree gives one chance per class, for example 0.7 for "pays back", 0.2 for "pays late" and 0.1 for "never pays". The chances of one tree for one loan add up to 1.

There are two ways to make one answer out of many trees:

- **By votes.** Each tree votes for the class with its own largest chance. The class with the most votes wins.
- **By the mean.** For each class $c$, take the mean of its chance over all $T$ trees. The class with the largest mean wins.

$$m_{c} = \frac{1}{T} \sum_{t=1}^{T} p_{t,c}$$

Here $p_{t,c}$ is the chance that tree $t$ gives to class $c$ for this loan.

**Write `forest_votes(proba)`.** `proba` is a float array of shape `(trees, loans, classes)`. Return three 1-D arrays with one value per loan: the class chosen by votes, the class chosen by the mean, and the mean chance of that second class. Classes are numbered from 0.

Every tie goes to the **smallest** class number: inside one tree, between vote counts, and between means. Two means closer than `1e-9` count as equal. Do not change the input.

The program around your function reads the cases and prints the results.
