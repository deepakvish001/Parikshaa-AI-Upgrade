Work out which counter serves each customer and when they finish. There are `k` counters, numbered 1 to `k`, all free at minute 0. Customer `i` arrives at minute `a` and needs `d` minutes.

Each customer, in the given order, gets the counter that **becomes free earliest**, counting all the customers before. Among counters free at the same minute, the smallest number wins. Work starts at minute `a` or when that counter is free, whichever is later.

**Write the function `serve(k, customers)`** that **returns**, for every customer, the pair `(counter, finish_minute)`. `customers` is a list of `(a, d)` pairs with `a` never decreasing.
