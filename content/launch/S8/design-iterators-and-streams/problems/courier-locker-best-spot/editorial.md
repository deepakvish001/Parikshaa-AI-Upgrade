## Problem

**After each customer, give the spot with the smallest total distance and that total.**

```text
Input          Output
5              8 0
8 2 14 3 100   2 6
               8 12
               3 17
               8 109
```

With two customers any spot between them is equally good, so the one nearer the start wins. With more, the spot is the middle position.

## Understand The Problem

- The total counts each customer once.
- Among equally good spots take the smallest position.
- Totals can be far above `2^31`.

> **Note:** Moving right by one metre changes the total by (customers on the left or here) minus (customers on the right).

## Coming Up With The Solution

### Example 1: three customers

Customers at 1, 4 and 10. At 4 the total is 3 + 0 + 6 = 9. At 5 it is 4 + 1 + 5 = 10, and at 3 it is 2 + 1 + 7 = 10. So 4 is best.

**Why this example?** It shows that the middle wins even when one side is much farther.

### Brute force

Sort and add all distances after every customer. With 30000 customers this is hundreds of millions of steps.

### Optimal

The best spot is the lower median. Keep the lower half in a max-heap and the upper half in a min-heap, the lower one equal or one bigger, and keep the sum of each. The top of the lower half is the median m. The lower side walks `m·size − sum` and the upper side `sum − m·size`.

## Writing The Solution

Make one `LockerPlanner`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-locker-best-spot-run]]

The time complexity is O(log q) per customer and the extra space is O(q).

Common mistake: using the average position instead of the middle one.

**The sum of distances is smallest at the median, and two sums give it at once.**
