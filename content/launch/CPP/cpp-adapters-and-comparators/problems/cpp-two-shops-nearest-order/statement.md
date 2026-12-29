Two shops stand at positions `p1` and `p2`. **Write the function `nearestFirst(int home)`**, declared as `auto nearestFirst(int home)`. It returns an empty `priority_queue<int, ...>` whose `top()` is always the order (a position on a road) nearest to `home`: the smallest `|x - shop|`. If two orders are equally near, the one with the **smaller position** `x` goes first. A lambda can be its comparator: give its type with `decltype` and pass the lambda to the constructor.

The program around the function is written for you. It makes one queue for each shop and uses both at the same time.
