## Problem

**Find the content of up to 1000 boxes with 256 questions "how many kings are in this group?".**

```text
Input   Output
5       10110
10110
```

Boxes 1, 3 and 4 hold kings, so the string is 10110. With so few boxes every method fits into the limit.

## Understand The Problem

- A reply is a count, not only yes or no.
- The limit of 256 is for every n, so it is hard only for many boxes.
- All questions can be fixed before the first reply comes.

> **Note:** A plan is a list of groups whose replies fix every box. We build large plans from small ones.

## Coming Up With The Solution

### Example 1: five boxes, four questions

Ask all boxes, then {3, 4}, then {2, 4, 5}, then {2, 3}. Take the filling 01011: the replies are 3, 1, 3, 1. The last two add up to 4. This is 2 · box 2 + (box 3 + box 4) + box 5, so 2 · box 2 + box 5 = 3. So box 5 and box 2 are 1. Then box 4 = 3 − 1 − 1 = 1, box 3 = 0, and the total gives box 1 = 0.

**Why this example?** It shows how the parity of a sum pays for one more box.

### Brute force

Ask for each box alone. That is 1000 questions, about four times too many. Halving with early stops also needs several hundred.

### Optimal

Suppose a plan finds N boxes with T questions, and its first group is everything. Use it on two halves and add T − 1 extra boxes. First ask everything, then the second half; call that reply s. For each other group ask A = X + Y + one extra box, and B = X + (second half without Y). Then A + B = 2X + s + extra. The parity gives the extra box, then X, then Y. The first question gives the kings of the first half after s and the extras are removed. So both halves have all replies of the small plan; solve them in the same way. The sizes grow 1, 2, 5, 13, 33, 81, 193, 449, 1025, and 1025 boxes need 256 questions. Boxes above n are left out.

## Writing The Solution

Read the input, call `findKings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kings-in-boxes-group-counts-run]]

The time complexity is O(T · n), T = 256 and the extra space is O(T · n).

Common mistake: forgetting that the total also counts the extra boxes.

**If you know the parity of a reply in advance, you waste one bit: put a new unknown there.**
