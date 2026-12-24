## Problem

**Find the smallest total of at least t that some choice of the prices can make.**

```text
Input     Output
4 8       8
6 5 4 3
```

The prices 5 and 3 add to 8, which is exactly the free delivery line.

## Understand The Problem

- Each thing is bought once or not at all.
- The bill may be exactly t.
- If the sum of all prices is below t, the answer is -1.

> **Note:** State: the things seen and the total made. Transition: skip the thing or add its price. Base case: total 0 with no things.

## Coming Up With The Solution

### Example 1: three prices

Take the prices 2, 7 and 8 with t = 11. At the start only 0 can be made. After 2 we have 0 and 2. After 7 we have 0, 2, 7 and 9. After 8 we also have 8, 10, 15 and 17. The first total from 11 upwards is 15.

**Why this example?** It shows that the best bill can be well above t when no choice lands near it.

### Brute force

Take or skip each thing and keep the best bill. With 100 things that is 2 to the power 100 choices.

### Optimal

Many choices make the same total, and only the total matters. So keep one mark for every total from 0 to the sum of all prices, at most 50000. For each price go from the largest total down and mark s if s − price was marked. Going down means the mark we read is from before this thing. At the end scan from t upwards.

## Writing The Solution

Read the input, call `smallestBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:free-delivery-smallest-bill-run]]

The time complexity is O(n · S), S is the sum of prices and the extra space is O(S).

Common mistake: walking the totals upwards, which lets one thing be bought again and again.

**Ask which totals are possible, then pick from them.**
