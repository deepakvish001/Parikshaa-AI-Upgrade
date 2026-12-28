Farida's store in Bhopal gets new item names every week, but her model wants a fixed number of columns. So every name gets a number, and the number picks one of `k` boxes.

Read a name letter by letter, with `a` = 1, `b` = 2, …, `z` = 26. Start with $h = 0$ and for each letter $c$ do

$$h \leftarrow (37 \cdot h + c) \bmod 10007$$

For `dal` the letters are 4, 1, 12 and $h$ goes 4, 149, 5525. The name's box is $h \bmod k$. Its sign is $+1$ if $\lfloor h / k \rfloor$ is even and $-1$ if it is odd.

There are `n` baskets. A **sale line** says: this basket has `qty` of this item. The table has one row per basket and `k + 1` columns:

- columns $0$ to $k - 1$: for every line of the basket, sign times `qty` is **added** to the box of its name;
- the last column: the sum, over the lines of the basket, of how common the name is. That is its number of times in the list `seen` of old names, divided by the length of `seen`. A name that is not in `seen` counts 0, and `qty` plays no part here.

A basket may have several lines of the same item, or no line at all (a row of zeros).

**Write `fill_boxes(seen, names, basket, qty, n, k)`.** `names` is an integer array of shape `(N, 10)`: the letters of each line's name as numbers, with `0` after the end of the name. `seen` has the same form with shape `(T, 10)`. `basket` and `qty` are integer arrays of length `N`. Return the array of shape `(n, k + 1)`. The `0`s after a name are not letters. Do not change the inputs.

The program around your function reads the cases, turns names into numbers and prints the results.
