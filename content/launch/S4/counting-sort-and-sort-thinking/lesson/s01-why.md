In `elementary-sorts` you wrote 3 sorts by hand, and in `sorting-with-comparators` you called the library. All of them **compare** 2 items at a time, and any sort that only compares needs about n log n comparisons in the worst case. This chapter adds 2 new things.

- **Sorting without comparing.** When the values are small whole numbers, like marks from 0 to 100, you can count how many times each value appears and write the values out in order. That is **counting sort**. It takes O(n + K) time, where K is the number of possible values. Its stable version sorts whole records by a small key and keeps ties in input order.
- **"Sort it first" thinking.** Many questions are hard on a jumbled list and easy on a sorted one: the 2 closest values, the repeats, the missing numbers, the median, the best way to make pairs. A good first question about any new problem is: **does the answer change if I shuffle the input?** If it does not, you are free to sort.

| after sorting | what becomes easy | cost after the sort |
|---|---|---|
| closest pair | it is always 2 neighbours | O(n) |
| repeats and distinct values | equal values sit in 1 run | O(n) |
| gaps and missing numbers | look at each pair of neighbours | O(n) |
| median, k-th smallest | read index n / 2 or k - 1 | O(1) |
| greedy pairing | pair neighbours, or smallest with largest | O(n) |

There is a catch. Sorting throws away **positions**. If the answer is "which runner" or "where", you must carry the original index along with each value. The chapter ends with radix sort, bucket sort, and a neat O(n) trick for the largest gap that uses the pigeonhole idea.

> **Note:** In a contest with n = 2 · 10^5, the library sort and counting sort both pass easily. Counting sort wins when n is in the millions, when you need the counts anyway, or when an interviewer asks for O(n).
