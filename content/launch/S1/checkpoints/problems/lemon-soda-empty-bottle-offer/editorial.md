## Problem

**Count all the bottles Ravi drinks with the exchange offer.**

```text
Input   Output
10 3    14
```

Ravi drinks 10 and has 10 empties. He gets 3 free and then has 4 empties. He gets 1 more and then has 2, which is not enough. The total is 14.

## Understand The Problem

- `n` is the number of bottles bought.
- `k` is how many empties buy one free bottle.
- Free bottles also become empty after drinking.

> **Note:** The offer can be used again and again, so one division is not enough.

## Coming Up With The Solution

### Example 1: a small picnic

Take 7 bottles and an offer of 4. He drinks 7 and has 7 empties. He gives 4 and drinks 1 free bottle, so 8 drinks, and now has 4 empties. He gives 4 again and drinks the 9th, then has 1 empty. The total is 9.

**Why this example?** The second exchange is possible only because of the first free bottle.

### Brute force

Drink the bottles one by one and keep a count of empties. When the count reaches k, turn them into a full bottle. It simulates every single drink.

### Optimal

Start with drunk and empty both equal to n. While empty is at least k, subtract k, then add 1 for the empty of the new bottle, and add 1 to drunk. When the loop stops, print drunk.

## Writing The Solution

Read the input, call `totalSodas`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lemon-soda-empty-bottle-offer-run]]

The time complexity is O(n / k) and the extra space is O(1).

Common mistake: adding only `n // k` free bottles and stopping there.

**Repeat a rule with while as long as it can still be used.**
