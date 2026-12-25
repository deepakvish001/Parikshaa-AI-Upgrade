## Problem

**Count the ways to give every tower a height so that neighbours differ by at least d and at most e.**

```text
Input   Output
3 1 2   8
1 3
2 4
1 2
```

With d = 1 and e = 2, each of the heights 2, 3 and 4 of tower 2 has 2 good heights before it. Each of the two heights of tower 3 then collects 2 + 2 ways, so there are 8 in all.

## Understand The Problem

- A way is one height for every tower, inside that tower's own range.
- Only neighbouring towers limit each other.
- With `d = 0` equal heights are allowed, and they must be counted once.

> **Note:** The allowed heights of the previous tower are not one range when d > 0. There is a hole in the middle.

## Coming Up With The Solution

### Example 1: a hole in the middle

Let the previous row be 1, 1, 1, 1, 1 for heights 1 to 5, with d = 2 and e = 3. For height 3, the range within 3 covers all five heights, so 5 ways. The middle within 1 covers heights 2, 3 and 4, so 3 ways. The result is 2: heights 1 and 5.

**Why this example?** It shows the subtraction: whole range minus hole, with no special case at the two ends.

### Brute force

For every height of every tower, loop over all heights of the previous tower. With 1000 towers and 3000 heights this is about 9 billion steps.

### Optimal

Keep one row: the number of ways for each height of the current tower. Build its prefix sums. For a height x of the next tower, take the sum from x − e to x + e. If d is at least 1, subtract the sum from x − d + 1 to x + d − 1. Each state costs a few operations, so the whole work is about 3 million steps.

## Writing The Solution

Read the input, call `countTowers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeway-tower-heights-with-saf-run]]

The time complexity is O(n · V) and the extra space is O(V).

Common mistake: adding the range below and the range above separately. With d = 0 both contain x itself. Also remember to add the modulus after a subtraction.

**When a state sums a whole range of the previous row, prefix sums make it O(1).**
