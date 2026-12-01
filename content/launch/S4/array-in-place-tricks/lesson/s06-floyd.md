Now a twist. The array has n + 1 values, each from 1 to n, so some value repeats. Find it **without changing the array**, with O(1) extra memory. Sorting, marking and cyclic sort all write, so they are out.

Read the array as a linked list: index i points to index `a[i]`. Start at index 0. No value is 0, so the walk never returns to 0 and must end in a loop. The repeated value v has 2 indexes pointing to it, so the loop starts at index v.

Take `2 6 4 1 3 5 4`, with n = 6:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[index] | 2 | 6 | 4 | 1 | 3 | 5 | 4 |

The walk is 0 → 2 → 4 → 3 → 1 → 6 → 4 → … Index 4 is reached from 2 and from 6, so the loop starts at 4: the repeated value.

Floyd's method finds that start in 2 phases:

1. `slow` moves 1 step at a time and `fast` moves 2, until they meet inside the loop.
2. Put `slow` back at index 0. Now move both 1 step at a time. They meet at the start of the loop.

Why does phase 2 work? Let the path before the loop have t steps. When they meet, `slow` has taken k steps and `fast` 2k. The extra k steps are whole loops. So t more steps from the meeting point land on the loop start, like t steps from index 0.

Here phase 1 meets at index 1 after 4 rounds, and phase 2 reaches 4 in 2 more: "floyd 4 in 6 steps" in **Worked example 4**. Time O(n), extra memory O(1), and nothing is written.
