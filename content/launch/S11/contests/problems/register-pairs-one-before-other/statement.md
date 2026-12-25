A blacksmith writes every order he gets in a register, one line each, in the order they arrive. Line `i` holds the number `c[i]` of the customer who placed it.

His apprentice keeps asking questions of one kind: given two customer numbers `x` and `y`, in how many ways can we pick **a line of `x` and a later line of `y`**? Formally, count the pairs `i < j` with `c[i] = x` and `c[j] = y`.

The two numbers may be equal, and a customer may have no line at all.

**Answer all `q` questions.**

Write the function `countBefore(n, c, queries)` (in Python and C: `count_before`) that returns the answers in order.
