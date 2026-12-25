A shop sells items numbered `1` to `n`. At night the owner has the list of the day's sales, one item number for each sale. He wants to know **how many items were never sold** and **which item sold most**. When several items sold equally often, take the smallest number. When nothing was sold, the best item is `0`.

**Write** `int day_report(int n, const int *sale, int q, int *best)`. It returns the number of unsold items and writes the best item into `*best`.

You may use `take(bytes)`, `take_zeroed(count, size)` and `give_back(p)`, which work like `malloc`, `calloc` and `free` and count the blocks you hold. A block from `take` starts with junk. Asking for size `0` gives `NULL`. **Return every block before the function ends.**
