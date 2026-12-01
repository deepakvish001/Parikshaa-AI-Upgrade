Two pointers works only when a move can safely rule something out. Here is when it cannot.

**Unsorted data.** Take `8 1 7 4` with target 11. The ends give 8 + 4 = 12, too big, so we drop 4. Then 8 + 7 = 15 drops 7, and 8 + 1 = 9 drops 8. We report no pair, but 7 + 4 = 11. Without sorting, "too big" says nothing about the other elements. Sort first, and keep the original positions if you need them. Or use a hash map: O(n) expected time, positions kept.

**Negative numbers in sum windows.** A same-direction window has a hidden rule: adding an element makes the sum bigger, and removing one makes it smaller. That holds only when every number is 0 or more. Find the longest block with sum at most 3 in `4 -7 2 3 1`:

- The window adds 4. The sum 4 is too big, so it drops 4.
- It then grows to `-7 2 3 1`: length 4, sum -1.

But the whole array has sum 4 - 7 + 2 + 3 + 1 = 3, with length 5. The window dropped 4 too early, before -7 could cancel it. With negatives, use prefix sums and another method.

**A test with no order.** Two pointers needs this: if `a[l] + a[r]` is too small, so is `a[l]` with any smaller partner. A test like "the sum is a prime" has no such order, so no move is safe.

> **Note:** Before you use two pointers, say why a move is safe. If you cannot finish that sentence, the idea probably does not apply.
