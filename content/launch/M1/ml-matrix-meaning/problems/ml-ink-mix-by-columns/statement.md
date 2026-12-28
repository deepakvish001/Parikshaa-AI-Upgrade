A photo printing shop pours several bottles of ink into one tray. The table `inks` tells what is inside the bottles:

- each **row** is one colour powder (cyan, magenta, yellow and so on),
- each **column** is one bottle, and the number is the grams of that powder in 1 ml of that bottle.

The list `amounts` tells how many ml are poured from each bottle, in the order of the columns. Write $a_j$ for column $j$ of the table and $x_j$ for the ml poured from bottle $j$. The tray then holds

$$y = x_1 a_1 + x_2 a_2 + \dots + x_n a_n$$

So $y$ is a **mix of the columns**. This is exactly what "matrix times vector" means.

**Write `ink_tray(inks, amounts)`.** `inks` is a float array of shape `(p, n)`: `p` powders, `n` bottles. `amounts` has shape `(n,)`. Return an array of shape `(p,)`: the grams of each powder in the tray. Do not change the inputs.

The program around your function reads the cases and prints the results.
