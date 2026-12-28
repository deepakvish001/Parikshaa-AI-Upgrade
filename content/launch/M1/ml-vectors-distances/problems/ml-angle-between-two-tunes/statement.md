A harmonium teacher writes a tune as a list of numbers, one for each note: how much more (or less) than usual that note is played. Playing the same tune louder makes every number bigger, but it is still the same tune. So she compares the **directions** of two lists and not their lengths.

The dot product $a \cdot b$ is the sum of $a_i b_i$ over all places $i$. The length $\|a\|$ is the square root of $a \cdot a$. The cosine $c$ of the angle $\theta$ (theta) between the two lists is

$$c = \frac{a \cdot b}{\|a\| \cdot \|b\|}$$

It is 1 for the same direction, 0 for a right angle and -1 for opposite directions.

**Write `tune_angle(a, b)`.** Both are 1-D float arrays of the same length. Return the cosine and the angle in **degrees**, from 0 to 180. If one of the lists (or both) holds only zeros, it has no direction: return cosine `0` and angle `90`. Do not change the inputs.

The program around your function reads the cases and prints the results. If you changed an input, it also prints the line `the inputs were changed`, and the answer is wrong.
