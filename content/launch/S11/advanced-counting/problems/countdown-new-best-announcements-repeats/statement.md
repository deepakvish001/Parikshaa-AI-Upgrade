There are `n` slips, and slip `i` has a song with star rating `rating[i]`. All songs are played, one after another, in some order.

A song gets a **"new best"** shout if its rating is **strictly higher** than every rating played before it. The first song always gets the shout. An equal rating does not.

Two orders are different only if at some position the ratings differ. Swapping two slips with the same rating changes nothing.

**Find the number of different orders with exactly `k` shouts, modulo `1000000007`.**

Write the function `countOrders(n, k, rating)` (in Python and C: `count_orders`) that returns this number.
