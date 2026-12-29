**Write** `int day_report(int n, const int *sale, int q, int *best)`. From a day's sales of items numbered `1` to `n`, it returns **how many items were never sold** and writes **the item sold most** into `*best`.

`sale` holds one item number for each of the `q` sales. When several items sold equally often, take the smallest number. When nothing was sold, the best item is `0`.

You may use `take(bytes)`, `take_zeroed(count, size)` and `give_back(p)`, which work like `malloc`, `calloc` and `free` and count the blocks you hold. A block from `take` starts with junk. Asking for size `0` gives `NULL`. **Return every block before the function ends.**
