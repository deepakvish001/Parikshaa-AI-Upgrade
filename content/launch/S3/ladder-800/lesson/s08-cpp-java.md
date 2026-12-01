Go through the list before every submit. The program follows all of it; both versions print the same 2 lines.

**C++:**

- `long long` for sums, products and counts; `int` stops at 2147483647.
- `'\n'`, never `endl`, which flushes every line.
- Reset per test: declare containers and counters inside `solve()`.
- `std::sort` is an introsort: O(n log n) on any input.

**Java:**

- `FastReader` (`BufferedReader` and `StringTokenizer`), never `Scanner` for large input.
- Build the output in a `StringBuilder` and print it once at the end.
- `long` for sums, products and counts.
- **Shuffle before `Arrays.sort(int[])`.** Primitive arrays are sorted with a quicksort. On Java 8 and 11, still common on judges, a crafted order can make it O(n²): about 4·10^10 steps for 2·10^5 values. A random shuffle breaks that order. A `long[]` is primitive too, so shuffle it as well.
- Or sort an `Integer[]` or a `List<Long>`: object sorts use TimSort, always O(n log n), but boxing costs time and memory.

> **Note:** The shuffle never changes the result, only the worst-case time.
