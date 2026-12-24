Baldev has `n` pipes lying end to end along his field, with lengths `len[i]`. He wants one single pipe.

In one step he joins **two pipes that are next to each other**. The new pipe takes their place, and its length is the sum of the two. The work of this step is the length of the **longer** of the two pipes (either one, if they are equal).

**Find the least total work needed to join all the pipes into one.** The order of the pipes cannot be changed.

Write the function `leastLabour(n, len)` (in Python and C: `least_labour`).
