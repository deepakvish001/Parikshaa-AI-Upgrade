## Problem

**How do you load something once, on first use, when many threads ask together and loading can fail?**

```text
Input     Output
2 3       40 0 2
10 20     30 0 2
0 0       20 0 2
3 0 0 1
2 1 0
1 1
```

In sample 1 shop 0 and shop 1 are each loaded by one thread; the others wait and read the same price.

## Understand The Problem

- A successful load is remembered for the whole day.
- A failed load is reported to one caller and remembered by nobody.

> **Note:** every shop needs its own flag, and a new object needs new flags.

## Coming Up With The Solution

### Example 1: one failure, three callers

Shop 4 fails once and three threads ask. One runs `load`, gets the exception and leaves. Another then runs `load`, which succeeds with price 15. The third finds the flag used and just reads 15. So one caller fails, two get 15, and `load` ran twice.

**Why this example?** it shows that a throwing run does not use up the flag.

### Brute force

One mutex for the whole book is correct, but a slow load of one shop stops customers of every other shop.

### Optimal

`std::call_once(flag, f)` runs `f` in exactly one of the callers while the others wait. When `f` returns, the flag is finished and everything `f` wrote is visible to all. When `f` throws, the flag is not finished, so another caller runs `f`. Keeping one flag per shop inside the object gives all the rules.

## Writing The Solution

Make one `PriceBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * k) and the extra space is O(n).

Common mistake: catching the exception inside the function given to `call_once`, which marks the shop as done with no price.

**Let the exception leave `call_once` if you want another try.**
