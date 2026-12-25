## Problem

**Add 1 to a number whose digits hang in a linked list, most significant first.**

```text
Input     Output
4         4 2 7 0
4 2 6 9
```

In `4 2 6 9` the last card that is not 9 holds 6. It becomes 7, and the single 9 after it becomes 0.

## Understand The Problem

- Each node holds one digit, and the head is the biggest place value.
- The carry starts at the far end, but the links only go forward.
- The answer is longer than the input only when every digit is 9.

> **Note:** The number can have 100000 digits, so no integer type can hold it. Work on the nodes.

## Coming Up With The Solution

### Example 1: a carry that runs across two cards

Take `5 1 9 9`. The cards that are not 9 hold 5 and 1, and the later one is 1. Raise it to 2, then turn both 9s behind it into 0. The result is `5 2 0 0`.

**Why this example?** The carry moves through two cards, so fixing only one neighbour would give a wrong answer.

### Brute force

Treat the digits as text, remove the 9s at the end, raise the digit before them and write zeros. It is O(n) but needs a full copy of the number.

### Optimal

Adding 1 changes a tail of the number only: the run of 9s at the end becomes zeros, and the digit just before that run grows by 1. In one walk keep a pointer to the last node that is not 9. Then raise that node and set every node after it to 0. When there is no such node, create a front node with 0 and raise it to 1.

## Writing The Solution

Read the input, call `addOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-add-one-accession-numb-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting the new front node, so `9 9` turns into `0 0`.

**To add one, find the last digit that is not 9; everything after it becomes zero.**
