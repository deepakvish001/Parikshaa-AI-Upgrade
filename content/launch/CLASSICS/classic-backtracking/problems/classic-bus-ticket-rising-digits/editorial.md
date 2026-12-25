## Problem

**For each limit find the largest number not above it whose digits never fall from left to right.**

```text
Input   Output
3       1299
1320    1234
1234    19
21
```

In 1320 the pair 3, 2 falls, so 3 becomes 2 and the rest become 9, giving 1299. In 21, 2 becomes 1 and the answer is 19.

## Understand The Problem

- Equal neighbours are allowed, only a smaller digit after a bigger one is a fall.
- The limit itself may be the answer.
- A leading zero disappears, so 10 gives 9.

> **Note:** There can be 10000 limits, each with up to 19 digits, so each one must be solved directly.

## Coming Up With The Solution

### Example 1: a fall that moves left

For 4430: the last pair 3, 0 falls, so 3 becomes 2 and the places after it will be 9. Next 4, 2 falls, so that 4 becomes 3. Then 4, 3 falls, so the first 4 becomes 3. The answer is 3999.

**Why this example?** One lowered digit can break the digit before it.

### Brute force

Count down from n and test every number. Near 10^18 this may need far more steps than any computer can do.

### Optimal

Go from right to left. If `digit[i-1] > digit[i]`, lower `digit[i-1]` by 1 and note place `i`. At the end write 9 in every place from the last noted place, which is the leftmost. Remove the leading zero.

## Writing The Solution

Read the input, call `risingTicket`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-ticket-rising-digi-run]]

The time complexity is O(L) per limit, L digits and the extra space is O(L).

Common mistake: fixing only the first fall found from the left, or forgetting the leading zero.

**Lower one digit and then everything after it is free to be 9.**
