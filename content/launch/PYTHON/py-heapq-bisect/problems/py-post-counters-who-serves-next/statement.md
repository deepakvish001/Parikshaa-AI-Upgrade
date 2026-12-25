A head post office has `k` counters, numbered 1 to `k`, all free at minute 0. Customers come in a fixed order; customer `i` arrives at minute `a` and needs `d` minutes.

Each customer, in that order, is given the counter that **becomes free earliest**, counting from all the customers before. Among counters free at the same minute, the smallest number wins. Work starts at minute `a` or when that counter is free, whichever is later.

**Write the function `serve(k, customers)`** that returns, for every customer, the pair `(counter, finish_minute)`. `customers` is a list of `(a, d)` pairs with `a` never decreasing.
