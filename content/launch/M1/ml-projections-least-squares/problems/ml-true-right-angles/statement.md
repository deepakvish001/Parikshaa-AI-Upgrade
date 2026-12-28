A sound app keeps every short tune as a row of `d` numbers. Two tunes **leave each other alone** when their rows stand at a right angle: then one can be turned up or down and the other is not touched.

Two rows $a$ and $b$ stand at an exact right angle when their dot product $a \cdot b$ is 0. Recorded numbers are never that clean, so the app allows a small slip `tol`, measured against the lengths of both rows:

$$|a \cdot b| \le \text{tol} \cdot \|a\| \cdot \|b\|$$

Here $\|a\|$ is the length of a row, the root of the sum of its squares. One tune may be recorded a million times louder than another; that must not change the answer.

**Write `quiet_pairs(rows, tol)`.** `rows` is a float array of shape `(n, d)`. Return how many pairs of different rows pass the test. Count each pair **once**. A row of only zeros is silence: it has no direction, so it is in **no** pair. Do not change `rows`.

The program around your function reads the cases and prints the results.
