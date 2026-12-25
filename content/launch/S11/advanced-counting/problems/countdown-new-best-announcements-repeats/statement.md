A radio host has `n` request slips. Slip `i` asks for a song with star rating `rating[i]`. The host will play all of them, one after another, in some order.

The host shouts **"new best"** for a song whose rating is **strictly higher** than every rating played before it. The first song always gets the shout. An equal rating does not.

Listeners only hear the ratings. So two orders are different only if at some position the ratings differ. Swapping two slips with the same rating changes nothing.

**Find the number of different orders in which the host shouts exactly `k` times, modulo `1000000007`.**

Write the function `countOrders(n, k, rating)` (in Python and C: `count_orders`) that returns this number.
