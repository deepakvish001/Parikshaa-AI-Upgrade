## Problem

**For every subtree, find the largest s such that at least s titles have at least s copies each.**

```text
Input     Output
4         2 2 1 1
1 1 2
7 5 7 9
1 2 1 3
```

In sample 1, section 2 has totals 2 and 3, so its score is 2. The root has totals 2, 2 and 3: only one total reaches 3, so the score stays 2.

## Understand The Problem

- Copies of one title from different shelves are added before counting.
- The score counts titles, so one title alone never gives more than 1.
- Totals can reach 3.5·10^13, so use 64-bit integers.

> **Note:** Stock only grows upward, so a section never has a smaller score than any of its children.

## Coming Up With The Solution

### Example 1: one update that raises the score

Let the totals be 4, 3, 2, with score 2: the titles above 2 are two, namely 4 and 3. Add 1 copy to the title with 2. Now three titles are above 2, so the score becomes 3. The two titles with exactly 3 then leave the group above, which keeps only the title with 4.

**Why this example?** It shows the three numbers to keep: the score, how many titles are above it, and how many sit exactly at each value.

### Brute force

Sum the titles of every subtree and sort the totals. In a long chain this is about 600 million entries to sort.

### Optimal

Keep for each section a map of totals, its score `s`, the number of titles with more than `s` copies, and how many titles have each total above `s`. Reuse the bigger child map and insert the smaller one title by title. An update moves one title from its old total to a new one. While more than `s` titles are above `s`, raise `s` and drop the titles with exactly the new `s` from that group. The score only moves up, and adding `m` titles can raise it by at most `m`, so the total work is O(n log n) map operations.

## Writing The Solution

Read the input, call `sectionScores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:section-score-titles-with-many-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: recomputing the score from the whole map after each merge. The merge is then fast but the answer is not.

**When an answer can only grow, keep it and push it forward instead of computing it again.**
