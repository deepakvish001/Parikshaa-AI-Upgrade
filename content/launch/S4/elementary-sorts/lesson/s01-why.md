In `sorting-with-comparators` you called the library: `sort` in C++, `Arrays.sort` in Java. It is fast, O(n log n), and you will use it in almost every real program. So why learn 3 slow sorts by hand?

- **Interviews ask for them.** "Sort this without the library", "is your sort stable?", "how many swaps does bubble sort make?" are common first-round questions. You must be able to write each one from memory, without an off-by-one.
- **They teach how a loop keeps a promise.** Each sort grows a part of the array that is already right, 1 step at a time. Saying that promise out loud is how you prove a loop correct, and you will do it again in binary search and greedy.
- **Insertion sort is not only for practice.** On nearly sorted data it runs in about O(n), and library sorts use it to finish small pieces of the array.
- **Swaps and shifts count something real.** The number of swaps bubble sort makes, and the number of shifts insertion sort makes, are both the number of **inversions**: pairs that are in the wrong order. Many contest problems ask for exactly that number.

| sort | the idea in 1 line | time |
|---|---|---|
| selection | find the smallest of the rest, swap it to the front | always O(n²) |
| bubble | swap neighbours that are out of order; the largest floats to the end | O(n²), O(n) if already sorted |
| insertion | take the next item, shift larger items right, drop it in the gap | O(n + inversions) |

Here n is the number of items. All 3 sort **in place**: they need only O(1) extra memory.

> **Note:** For a real program with n = 10^5, call the library. An O(n²) sort would make about 5 · 10^9 comparisons there. These 3 sorts are for small n, for nearly sorted data, and for questions about the sorting process itself.
