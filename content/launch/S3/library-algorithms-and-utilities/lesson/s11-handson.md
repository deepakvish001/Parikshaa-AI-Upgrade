**Task: count and first position.** Read n sorted integers and q queries x. For each x, print how many elements equal x and the index of the first element ≥ x, or n if there is none. For [2 4 4 4 7 9] and the queries 4, 5, 1, 9 and 10 the answers are "3 1", "0 4", "0 0", "1 5" and "0 6".

A scan per query is O(n · q), up to 4 · 10^10 steps for n = q = 2 · 10^5. 2 binary searches cost O(log n) per query.

In C++ call `lower_bound` and `upper_bound` and subtract. In Java skip `Arrays.binarySearch`, which gives any index of x and a negative code when x is missing; write 1 bound function with a flag for `<` or `<=`. Both starters read fast and print; only the 2 searches are missing.
