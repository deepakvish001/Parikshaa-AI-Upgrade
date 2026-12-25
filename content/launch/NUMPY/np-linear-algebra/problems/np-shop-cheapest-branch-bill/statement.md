A shop sells `p` items in `s` branches, and each branch has its own prices. `c` customers each send a shopping list. A customer buys the whole list at one branch.

**Write `cheapest(qty, price)`.** `qty[i][j]` is how many of item `j` customer `i` wants. `price[j][k]` is the price of item `j` at branch `k`. Return two integer arrays of length `c`: for every customer the number of the cheapest branch (from `1`) and the bill there. If several branches are equally cheap, take the smallest number.
