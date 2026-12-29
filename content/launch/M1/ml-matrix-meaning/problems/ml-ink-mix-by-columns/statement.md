Return the grams of each powder in a tray filled from several ink bottles.

In the table `inks`, each **row** is a colour powder and each **column** a bottle; the number is the grams of that powder in 1 ml of that bottle. `amounts` gives the ml poured from each bottle, in column order. With $a_j$ for column $j$ and $x_j$ for the ml from bottle $j$:

$$y = x_1 a_1 + x_2 a_2 + \dots + x_n a_n$$

So $y$ is a **mix of the columns**: this is what "matrix times vector" means.

**Write `ink_tray(inks, amounts)`.** `inks` has shape `(p, n)`: `p` powders, `n` bottles. `amounts` has shape `(n,)`.

**Return an array of shape `(p,)`: the grams of each powder in the tray.** Do not change the inputs. The surrounding program reads the cases and prints the results.
