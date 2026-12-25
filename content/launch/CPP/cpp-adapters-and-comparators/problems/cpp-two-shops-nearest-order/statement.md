Two sweet shops stand on one long road, at positions `p1` and `p2`. Each shop has its own waiting orders, and every order is a position on the road. A shop always delivers **the order nearest to itself**: the smallest `|x - shop|`. If two orders are equally near, the one with the **smaller position** `x` goes first.

**Write the function `nearestFirst(int home)`**, declared as `auto nearestFirst(int home)`. It returns an empty `priority_queue<int, ...>` whose `top()` is always the order nearest to `home`. A lambda can be its comparator: give its type with `decltype` and pass the lambda to the constructor.

The program around the function is written for you. It makes one queue for each shop and uses both at the same time.
