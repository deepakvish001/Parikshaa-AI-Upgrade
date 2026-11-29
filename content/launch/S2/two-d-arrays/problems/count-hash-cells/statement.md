Gopal Kaka has a mango orchard near Ratnagiri. The orchard is a grid of plots with `n` rows, and each row has `m` plots. On his map, a plot with a mango tree is drawn as `#`, and an empty plot is drawn as `.`.

Before the season, the buyer from the market asks him two things:

1. **How many mango trees are there in all?**
2. **Which row has the most trees?** Rows are counted from 1, from the top of the map.

Write two functions. `countHash(g)` gets the map `g` (each row is a string) and returns the number of `#` cells. `bestRow(g)` returns the row with the most `#` cells, counting from 1. The program around them reads the input and prints the two answers on one line.

If two or more rows have the most trees, give the **first** of them. If there are no trees at all, every row has 0, so the answer row is 1.
