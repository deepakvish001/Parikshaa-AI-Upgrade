## Problem

**Find the least starting money that lets Meena finish every errand in some order.**

```text
Input   Output
4       4
5 -4
2 3
6 -2
1 0
```

The fourth errand costs nothing and asks 1, so it goes first. The second asks 2 and earns 3, so it is next. The third leaves at least 4 rupees after it, the first only 1, so the third goes before the first. The start money grows 1, 2, 3 and 4, so the answer is 4.

## Understand The Problem

- `need` is money that must be in the purse before the errand starts.
- `change` is what the errand adds or removes.
- The start money must cover the worst moment of the whole order.

> **Note:** The end money is the start plus the sum of all changes. The order cannot change the end, only the lowest moment.

## Coming Up With The Solution

### Example 1: one earner and two spenders

Take (need 4, change 2), (need 9, change -8) and (need 6, change -1). The earner goes first, so the start is at least 4. The spenders leave 1 and 5, so the one that leaves 5 goes next. It asks 6 and we already have 2 extra, so 4 is enough. The last asks 9 and we have 1 extra, so the start must be 8.

**Why this example?** The last errand in this walk decides the answer, although the first looked like the start.

### Brute force

Try every order. With 100000 errands there are far too many orders to try.

### Optimal

Earning errands only raise your money, so doing them early never hurts. Among them take the smallest need first: each one only makes the next easier. For two spending neighbours, let `left = need + change` and `spend = -change`. Putting the larger `left` first asks at most `left + spend + other spend`, while the other order asks exactly that or more. So sort spenders by `need + change`, largest first. Then one pass keeps `start = max(start, need - have)`.

## Writing The Solution

Read the input, call `smallestPurse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-purse-for-all-errands-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting spenders by `need` alone. An errand that asks a lot but spends almost everything should often wait.

**Compare two neighbours, find which order needs less, and sort by that rule.**
