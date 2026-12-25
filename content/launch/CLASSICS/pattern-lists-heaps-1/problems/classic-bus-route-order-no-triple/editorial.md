## Problem

**Arrange the buses in the longest order with no route three times in a row.**

```text
Input   Output
1 1 7   ccaccbcc
```

There are 7 buses on route `c` and only 2 others. Two separators make three blocks of at most two `c`, so 6 + 2 = 8.

## Understand The Problem

- The counts are upper limits: a bus may stay back.
- Two equal letters together are fine; three are not.
- Many boards can have the greatest length.

> **Note:** Only the length is judged, together with the two rules on the board.

## Coming Up With The Solution

### Example 1: one big route and one small one

Take `a = 5`, `b = 1`, `c = 0`. Write `a`, `a`. A third `a` is blocked, so `b` goes. Then `a`, `a` again. Now `a` is blocked and `b` is used up, so the board `aabaa` ends with one `a` left over.

**Why this example?** It shows the only way to lose buses: one route is so large that the others cannot separate it.

### Brute force

Try every allowed letter at every step and keep the longest result, remembering states. It works for counts around 7, but 10^5 buses give far too many states.

### Optimal

The pile that is hardest to place is the largest one, so use it whenever you may. Look at the three counts and take the largest whose letter does not already stand twice at the end. When the largest is blocked, the next one breaks the run and the large pile can continue. When nothing is allowed, only the large letter remains and no other order could have placed more of it, because each other bus was spent as a separator or is still there to be used. Each step costs three comparisons.

## Writing The Solution

Read the input, call `longestBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-route-order-no-tri-run]]

The time complexity is O(a + b + c) and the extra space is O(a + b + c).

Common mistake: always writing two of the biggest route together. With `a = 7`, `b = 2` that gives 6 letters instead of 8.

**Spend the biggest pile first, and break a run only when you must.**
