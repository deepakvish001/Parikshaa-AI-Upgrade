Variable windows show up as "the longest substring without a repeated character", "the longest stretch with at most k distinct values", "the shortest subarray with sum at least S", "the smallest window that holds every letter of a word" and "count the subarrays with exactly k odd numbers".

A good answer follows a path:

1. Say the brute force: every start and every end, O(n^2).
2. Name the rule, and say why it is monotone.
3. Name the state and its O(1) update: a sum, a count, or a table plus `missing`.
4. Say where the answer is taken: after the shrink for "longest", inside it for "shortest", `r - l + 1` for counting.
5. Give the cost with the amortised argument: each element enters once and leaves at most once, so O(n).
6. End with edge cases: no answer, 1 item that alone breaks the rule, the whole array, negative values.

In contests (ratings about 1200 to 1600), "exactly k" usually wants the atMost trick, and negative values want prefix sums. A binary search on the answer length can often be swapped for a simpler window.

> **Note:** If the interviewer adds "now the values can be negative", do not patch the window. Say why it breaks, then switch to prefix sums.
