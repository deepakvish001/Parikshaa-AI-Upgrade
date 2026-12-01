At the end of the term, Mrs. Kulkarni makes the merit list of her class. The marksheet lists `n` students in roll-number order: each line has a name and the total marks, from `0` to `500`.

The merit list shows the students from the **highest total to the lowest**. Students with **equal totals keep their marksheet order**: if Meena comes before Sana in the marksheet and both have 72, Meena comes before Sana in the merit list too. A sort that keeps equal items in their old order is called **stable**.

**Print the names in merit-list order, one per line. Then print one more line: the number of students whose position in the merit list is different from their position in the marksheet.**

Sort with your own merge sort. Do not use the library sort: in C++, `std::sort` is not stable and may reorder students with equal marks.

- Keep a list `order` of input positions, at the start `0, 1, ..., n − 1`. Write `mergeSortByMarks(order, marks, lo, hi)` (in Python `merge_sort_by_marks(order, marks, tmp, lo, hi)`, in C `merge_sort_by_marks`). It sorts `order[lo..hi]` so that the marks `marks[order[...]]` go from high to low, and equal marks keep their input order.
- Write `countMoved(order)` (in Python `count_moved`, in C `count_moved(order, n)`). After the sort, `order[p]` is the input position of the student at merit position `p`. It returns how many positions `p` have `order[p] ≠ p`.

All names are different.
