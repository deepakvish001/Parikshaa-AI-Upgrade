A train comes somewhere between minute $a$ and minute $b$ (with $a < b$), and no part of this window is more likely than another. Minutes are counted from the time in the timetable, so a negative minute means early.

Time is not a list of a few values, so we do not give a chance to each single moment. We draw a line of flat height over the window. The **density** is this height, and the area under the line is the chance:

- The whole area must be 1, so inside the window, **both ends included**, the density is $\frac{1}{b - a}$. Outside it is 0.
- $F(x)$ is the chance that the train has come by minute $x$: the area to the left of $x$. It is 0 up to $a$ and 1 from $b$ on.

The mean of the arrival minute is the middle of the window. Its variance is $\frac{(b - a)^2}{12}$; use this as given.

**Write `window_facts(a, b, x)`.** `a` and `b` are floats and `x` is a 1-D float array of minutes. Return four things in this order: the mean, the variance, an array with the density at each place of `x`, and an array with $F$ at each place of `x`. Do not change `x`.
