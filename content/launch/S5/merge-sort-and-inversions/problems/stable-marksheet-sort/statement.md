A marksheet lists `n` students in roll-number order: each line has a name and total marks from `0` to `500`. The merit list goes from the **highest total to the lowest**. Students with **equal totals keep their marksheet order** (a sort that does this is **stable**). So if Meena comes before Sana in the marksheet and both have 72, Meena stays first.

**Print the names in merit-list order, one per line. Then print the number of students whose position in the merit list differs from their marksheet position.**

Sort with your own merge sort, not the library sort: `std::sort` in C++ is not stable.

- Keep a list `order` of input positions, at the start `0, 1, ..., n − 1`. Write `mergeSortByMarks(order, marks, lo, hi)` (in Python `merge_sort_by_marks(order, marks, tmp, lo, hi)`, in C `merge_sort_by_marks`). It sorts `order[lo..hi]` so that `marks[order[...]]` go from high to low, and equal marks keep input order.
- Write `countMoved(order)` (in Python `count_moved`, in C `count_moved(order, n)`). After the sort, `order[p]` is the input position of the student at merit position `p`. It returns how many `p` have `order[p] ≠ p`.

All names are different.
