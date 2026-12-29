You get a map with `n` rows, each of `m` plots. A plot with a mango tree is `#`, and an empty plot is `.`. Find two things:

1. **How many mango trees are there in all?**
2. **Which row has the most trees?** Rows are counted from 1, from the top of the map.

Write two functions. `countHash(g)` gets the map `g` (each row is a string) and returns the number of `#` cells. `bestRow(g)` returns the row with the most `#` cells, counting from 1. The program around them reads the input and prints the two answers on one line.

If two or more rows have the most trees, give the **first** of them. If there are no trees at all, every row has 0, so the answer row is 1.
