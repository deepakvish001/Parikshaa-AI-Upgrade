A sort is **stable** if items with equal keys stay in the order they had in the input. You met this word with library sorts. Now you can see **why** a sort is stable or not, by looking at how it moves items.

**Bubble sort is stable.** It swaps only neighbours, and only when the left one is **strictly** bigger. 2 equal items are never swapped with each other, and no item can jump over an equal item without being swapped with it. So equal items never change order.

**Insertion sort is stable.** The key shifts left only past items **strictly** bigger than it. It stops at the first item equal to it, so it lands right after that item, as in the input.

**Selection sort is not stable.** Its swap is a long jump. Take `4a 4b 3`, where 4a and 4b are equal keys. Pass 1 finds 3 and swaps it with 4a: `3 4b 4a`. Now 4b is in front of 4a, and the next passes leave it that way. The swap threw 4a over 4b. You can make selection sort stable by shifting the smallest item to place i instead of swapping, but then it does up to n(n - 1)/2 writes, like insertion sort.

> **Note:** Stability depends on `>` versus `>=`. Write `a[j] >= key` in insertion sort, or swap neighbours on `>=` in bubble sort, and the list is still sorted, but equal items flip. A test with only distinct values will never show the bug.

**All 3 side by side.**

| | selection | bubble, early stop | insertion |
|---|---|---|---|
| comparisons, sorted input | n(n - 1)/2 | n - 1 | n - 1 |
| comparisons, worst case | n(n - 1)/2 | n(n - 1)/2 | n(n - 1)/2 |
| moves | at most n - 1 swaps | 1 swap per inversion | 1 shift per inversion |
| time, best / worst | O(n²) / O(n²) | O(n) / O(n²) | O(n) / O(n²) |
| faster on nearly sorted data? | no | only without turtles | yes: O(n + inversions) |
| stable? | no | yes | yes |
| extra memory | O(1) | O(1) | O(1) |

Which one to use? For small n or nearly sorted data, insertion sort. When each move is very costly and stability does not matter, selection sort, for its n - 1 swaps. Bubble sort is mostly for questions about adjacent swaps; in practice insertion sort beats it.

**Worked example 4**, in the next section, runs all 3 on the same student records with equal marks and checks each result for stability.
