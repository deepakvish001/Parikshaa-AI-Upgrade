## Problem

**Find the code of each safe without spending more than the budget.**

```text
Input        Output
1            7
10 1 2 6 7
```

Costs 1 and 2 give room for 1, 1, 2, 3, 5, 8, 13 codes with 0 to 6 units, so 6 units are the least for 10 codes, and the questions find 7.

## Understand The Problem

- A true answer costs `a`, a false answer costs `b`.
- The limit is on the units used along your own path, not on the number of questions.
- The budget is the smallest that works, so a bad split anywhere can fail.

> **Note:** The budget is already given, but you still need to know how much room each smaller budget has.

## Coming Up With The Solution

### Example 1: costs 1 and 2

With a = 1 and b = 2 the room grows as 1, 1, 2, 3, 5, 8. For 8 codes the budget is 5. Ask about 5, because the true side may hold f(4) = 5 codes and the false side f(3) = 3. If x is 6, the answer is false and costs 2. With 3 left ask about 7, then about 6.

**Why this example?** It shows that the split follows Fibonacci numbers, not halves.

### Brute force

Halve the range every time. When the two costs differ a lot, a path of dear answers spends far more than the budget, for example about 40 times 20 units.

### Optimal

Let f(c) be the largest number of codes that can always be found with c units. A question splits them into a true side, which then has c - a units, and a false side with c - b. So f(c) = f(c - a) + f(c - b) when both answers are affordable, and 1 otherwise. Fill the table once, cap it at n, and at each step give the true side f(c - a) codes. The false side then fits in f(c - b).

## Writing The Solution

Read the input, call `findCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:safe-dial-with-costly-alarm-run]]

The time complexity is O(budget) per safe and the extra space is O(budget).

Common mistake: halving anyway, or giving the true side the room of the false side.

**When answers have different prices, split by how much each branch can still handle.**
