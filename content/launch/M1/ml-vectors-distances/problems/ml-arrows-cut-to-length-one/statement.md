A photo lab describes every print by `d` numbers, one for each ink: how far that ink was pushed up (positive) or down (negative) from plain grey. A faint print and a strong print of the same photo have the same **mix**, but the numbers of one are a few times the numbers of the other.

Think of a print as an arrow $x$ that starts at zero. To compare only the mix, cut or stretch every arrow to length 1 and keep its direction. Such an arrow is called a **unit vector**:

$$\|x\| = \sqrt{x_1^2 + x_2^2 + \ldots + x_d^2} \qquad u = \frac{x}{\|x\|}$$

Here $\|x\|$ is the length of the arrow $x$, $x_j$ is its number for ink $j$, and $u$ is the answer for this print.

A plain grey print is all zeros. It has no direction, so its row **stays all zeros**. However short an arrow is, if it is not all zeros it must come out with length 1.

**Write `cut_to_one(prints)`.** `prints` is a 2-D float array with `n` rows and `d` columns, **one print in each row**. Return an array of the same shape with every row cut to length 1. Do not change the input.

The program around your function reads the cases and prints the results.
