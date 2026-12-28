**Interviewer:** "A pickle maker writes down `d` numbers for each of `n` jars, such as days in the sun and spoons of salt, and what became of the jar: kind 0, 1, 2 and so on. My program looks for the best first cut of a tree. It loves to cut off one single jar and leave a big mixed group. And when I part the jars at the threshold it returned and count both groups by hand, I get another score. Please repair it."

This is what it **should** do. A group in which kind $j$ has the share $p_j$ has the mix

$$G = 1 - \sum_{j} p_j^2$$

so a group of one kind has mix 0. A cut `(c, h)` sends a jar left when its column `c` is at most `h`, and right otherwise. With $n_L$ jars left and $n_R$ jars right, its score is

$$\text{score} = \frac{n_L G_L + n_R G_R}{n}$$

and **smaller is better**. The threshold `h` must be exactly halfway between two **different** values that stand next to each other when column `c` is sorted.

Scores that differ by at most `0.000000001` count as equal. Among equal ones the smallest column wins, then the smallest `h`. If no cut is possible, return `-1, 0.0` and the mix of all the jars.

**Repair `best_cut(x, y, kinds)`.** `x` is a float array of shape `(n, d)`, `y` holds the kinds, whole numbers from 0 to `kinds - 1`. Return the column (counted from 0), the threshold and the score. Do not change the inputs. The ready function `mix` is right.

The starter holds the whole broken program. There may be more than one fault.
