## Problem

**Keep the shed up to date and count the attachments that fit each tractor.**

```text
Input   Output
6 3     2
+ 1     2
+ 6
+ 3
? 3
- 1
? 7
```

Tractor 3 has points 0 and 1. Attachment 1 needs point 0 and attachment 3 needs both, so two fit. Attachment 6 needs point 2 and does not.

## Understand The Problem

- An attachment fits when its bits are all inside the tractor's bits.
- A `-` removes one copy only.
- The answer counts the shed at that moment.

> **Note:** The shed changes between questions, so one table computed once is useless.

## Coming Up With The Solution

### Example 1: four hook points, low half is bits 0 and 1

Add attachment 6. Its low half is 2 and its high half is 1, so add 1 at rows 1 and 3, column 2. Ask tractor 7: its row is 1 and its low half is 3, so add columns 0 to 3 of row 1. The sum is 1.

**Why this example?** It shows how the two halves are handled by the two different operations.

### Brute force

Keep the attachments in a list and check all of them for each question, about 900 million checks at the limit. Summing over all submasks of `y` costs 65536 steps a question and is slow too.

### Optimal

Write each mask as a high half and a low half. Keep `table[H][l]`: the number of attachments with low half exactly `l` and high half inside `H`. A change of attachment `x` touches the rows `H` that contain its high half, at column `low(x)`: at most 256 cells. A question for `y` reads row `high(y)` and adds the columns that are subsets of `low(y)`: again at most 256 cells. Each attachment that fits is counted exactly once, in the column of its own low half.

## Writing The Solution

Read the input, call `shedQueries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tractor-shed-attachments-that-run]]

The time complexity is O(q · 2^(m/2)) and the extra space is O(2^m).

Common mistake: stopping the submask loop before 0, or keeping the shed as a set so that equal attachments vanish.

**When updates and queries are both many, give half of the bits to each.**
