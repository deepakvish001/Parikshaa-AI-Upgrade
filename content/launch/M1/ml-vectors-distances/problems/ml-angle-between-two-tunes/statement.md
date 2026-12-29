Return the cosine and the angle between two lists of numbers.

A tune is a list with one number per note; playing it louder makes every number bigger. So we compare **directions**, not lengths.

The dot product $a \cdot b$ is the sum of $a_i b_i$. The length $\|a\|$ is $\sqrt{a \cdot a}$. The cosine $c$ of the angle $\theta$ is

$$c = \frac{a \cdot b}{\|a\| \cdot \|b\|}$$

It is 1 for the same direction, 0 for a right angle and -1 for opposite directions.

**Write `tune_angle(a, b)`.** Both are 1-D float arrays of the same length.

**Return the cosine and the angle in degrees, from 0 to 180.**

- If one list (or both) holds only zeros, return cosine `0` and angle `90`.
- Do not change the inputs; if you do, the program prints `the inputs were changed` and the answer is wrong.

The surrounding program reads the cases and prints the results.
