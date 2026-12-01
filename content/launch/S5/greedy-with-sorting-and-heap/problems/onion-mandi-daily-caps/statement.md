Lasalgaon, near Nashik, has one of the biggest onion mandis in the country. Shinde kaka trades onions there, and this season his nephew has built him a price forecast that turns out to be exact: on day `i` one bag of onions costs `price[i]` rupees, both to buy and to sell.

The mandi is crowded, and the number of bags Shinde kaka can move in a day is limited by the trucks and the labour he can get. On day `i` he may **buy** some bags or **sell** some bags, but **at most `cap[i]` bags** that day. (Buying and selling on the same day is allowed, but it is pointless: both happen at the same price.)

He starts the season with no bags. He can never sell a bag he does not have. His godown is big enough for any number of bags, and keeping them costs nothing. Bags still in the godown at the end of the season are worth nothing to him.

**For each season, print the largest profit Shinde kaka can make: the money from all his sales minus the money for all his purchases.**

If prices only fall, the best is to do nothing, and the answer is 0.

There are `t` seasons (test cases). Write the function `bestProfit(price, cap)` (in Python and C: `best_profit`) that returns the answer for one season. A day can allow up to `10^4` bags, so trading one bag at a time is too slow. The profit can pass `2^31`: use 64-bit integers.
