## Problem

**Find the bill amount, the items left and the wrong removals.**

```text
Input    Output
5        80 2 1
+ 7 50
+ 9 30
+ 7 40
- 7
- 5
```

The scans add 50, 30 and 40. The removal of code 7 takes the newest copy, 40, so 80 and 2 items stay. Code 5 has nothing, so there is 1 wrong removal.

## Understand The Problem

- A removal names only the code, not the price.
- The newest copy of that code leaves first.
- A removal with no copy changes nothing except the wrong count.

> **Note:** The same code may have many prices, so a count per code is not enough. You must remember each price in order.

## Coming Up With The Solution

### Example 1: two prices for one code

Scan code 2 at 15, then at 35. Now remove code 2 once: the 35 leaves and 15 stays. Remove again: 0 stays. A third removal is wrong. The answer is 0, 0, 1.

**Why this example?** It shows the order of removal and the guard for an empty pile.

### Brute force

Keep the bill as one list and search it from the end for every removal. With 50000 scans and 50000 wrong removals this is about 2.5 billion steps.

### Optimal

Each code gets its own stack of prices in a hash map. A scan pushes the price. A removal first checks for an empty stack and counts it as wrong; otherwise it pops. Update the amount and the item count at the same moment, so nothing has to be added up at the end. Use a 64-bit amount: it can reach 10^11.

## Writing The Solution

Read the input, call `billSummary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:billing-scanner-remove-last-sc-run]]

The time complexity is O(n) on average and the extra space is O(n).

Common mistake: keeping the amount in an `int`. It overflows after about 2000 items of the highest price.

**One key, one stack, and check for empty before you pop.**
