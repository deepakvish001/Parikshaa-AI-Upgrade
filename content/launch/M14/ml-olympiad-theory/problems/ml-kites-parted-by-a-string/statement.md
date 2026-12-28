In the photo of a kite festival, `n` kites are points on a flat picture. A tight string is held against it, and it must touch `g` fixed posts. Every kite is then on the red side or on the blue side. The same question is asked in `d` dimensions, where the string is a flat cut and the kites are the examples of a linear classifier with a bias:

$$\text{red if } a \cdot x + b > 0, \quad \text{blue if } a \cdot x + b < 0, \quad a \cdot s + b = 0 \text{ for each post } s$$

Here $a$ is any direction except all zeros, $b$ is any number, and no kite may lie on the cut. The points are in general position: any `d + 1` or fewer of the kites and posts together are affinely independent (for `d = 2`: all points differ and no three are on a line).

A **parting** says for each kite whether it is red or blue. Swapping the two colours gives a different parting. Of all $2^n$ partings only some can be made by a cut; their part of $2^n$ is the **share**.

**Write `count_partings(n, d, g, q)`.** Return three numbers: the natural logarithm of the number of partings that can be made; the share; and the largest number of kites for which the share is still at least `q`, with the same `d` and `g`. A share less than `0.0000001` below `q` counts as reaching it.
