- **Plan:** 20 minutes alone, then hint 1, then the editorial; upsolve within 24 hours; 1 diary row per miss.
- **Map:** n ≤ 20 → brute force; YES/NO → invariant or construction; min or max → sort and a proven greedy; range sums → prefix sums; count pairs → hash map or sort; the largest again and again → priority queue; huge number → string.

**S3 in 4 lines:**

- **Complexity:** about 10^8 steps per second; n = 2·10^5 needs O(n log n).
- **STL and Collections:** `vector` / `ArrayList`, hash set and map, `set` / `TreeSet`, `priority_queue` / `PriorityQueue`, `sort` with a comparator.
- **Language traps:** overflow, slow I/O, boxing and `Integer ==`, unshuffled `Arrays.sort(int[])`.
- **Framework:** read, limits, small cases by hand, brute force, improve, test edges, submit.
