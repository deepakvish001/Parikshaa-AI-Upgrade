Count how many red/blue labellings of `n` points in `d` dimensions a linear classifier can make when its boundary must pass through `g` fixed points.

**Write `count_partings(n, d, g, q)`.** The classifier:

$$\text{red if } a \cdot x + b > 0, \quad \text{blue if } a \cdot x + b < 0, \quad a \cdot s + b = 0 \text{ for each post } s$$

$a$ is any non-zero direction, $b$ any number, and no kite lies on the cut. Kites and posts are in general position: any `d + 1` or fewer of them are affinely independent (for `d = 2`: all differ, no three on a line). A **parting** says red or blue for each kite; swapping colours gives a different parting. The **share** is (partings that can be made) / $2^n$.

**Return three numbers:** the natural log of the number of possible partings; the share; and the largest number of kites for which the share is still at least `q`, with the same `d` and `g`. A share less than `0.0000001` below `q` counts as reaching it.
