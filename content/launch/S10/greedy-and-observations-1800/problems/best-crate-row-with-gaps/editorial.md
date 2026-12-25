## Problem

**Print the largest list of k grades that obeys the widths.**

```text
Input         Output
6 3           9 5 8
4 9 2 7 5 8
1 3 1 2 1 1
```

Grade 9 can start a chain of 3, so it is taken first. Its width 3 moves the next pick to position 5. There 5 comes before 8, and both are needed.

## Understand The Problem

- `d[i]` is counted from the crate you take, not from the one before it.
- The order of the line stays.
- `-1` means even the longest possible chain is shorter than k.

> **Note:** A high grade is useless if too few crates can follow it.

## Coming Up With The Solution

### Example 1: two equal grades with different widths

Take grades 6, 6, 2, 3 with widths 3, 1, 1, 1 and k = 2. Both crates with grade 6 can start. The first one frees position 4, the second frees position 3. The second is better: it can still be followed by the 2 or the 3, so the answer is 6 3.

**Why this example?** It shows that the leftmost of the largest grades is not always the right one.

### Brute force

Try every set of k positions. With 60000 crates that number has thousands of digits.

### Optimal

First compute `chain[i] = 1 + after[i + d[i]]`, where `after[j]` is the best chain from position j or later. When r picks are still needed, a crate is usable if its chain is at least r. The first grade should be as large as possible, so take the largest usable grade. Among equal grades only the free position `i + d[i]` matters, and the smallest one keeps the most choices. As r falls, more crates become usable; push them into a heap and drop the ones before the free position.

## Writing The Solution

Read the input, call `bestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-crate-row-with-gaps-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: breaking ties by position. It was right when all widths were equal, and it is wrong here.

**Check that the rest can still be done, then be as greedy as you like.**
