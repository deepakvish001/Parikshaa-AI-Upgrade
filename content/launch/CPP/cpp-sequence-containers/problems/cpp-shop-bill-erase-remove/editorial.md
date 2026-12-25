## Problem

**How do you delete every item that matches a value or a rule from a vector, keeping the order?**

```text
Input   Output
7       2 2 35 25
1 40    1 2 35 25
1 10    bill 10 25
1 40
1 25
2 40
1 8
3 10
```

After cancelling 40 the bill is 10, 25, total 35. Then 8 is added, and dropping items below 10 removes only the 8. The bill is 10, 25.

## Understand The Problem

- Cancel removes one exact price, everywhere.
- Drop removes prices strictly below `m`.
- The vector must really become shorter.

> **Note:** the total can pass the range of `int`, so the program adds it in `long long`.

## Coming Up With The Solution

### Example 1: remove and then cut

Take 3, 7, 3, 9 and cancel 3. `remove` moves 7 and then 9 to the front and returns an iterator to the third place. The last two places now hold leftovers you must not use, and the size is still 4. `erase(keep, end)` cuts them, leaving 7, 9. Two items were removed.

**Why this example?** without the erase the size would still be 4.

### Brute force

Push the items you keep into a second vector and assign it to the bill. It is correct, but needs extra memory and a loop of your own.

### Optimal

An algorithm works only through iterators, so it cannot change the size of a container. `remove` and `remove_if` shift the kept elements forward, keeping their order, and return the new logical end. The member function `erase` then deletes the tail. The distance from that iterator to `end()` is the number removed. Calling `erase` with an empty range is allowed, so no special case is needed.

## Writing The Solution

Read the input, call `cancelPrice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(1).

Common mistake: forgetting the erase, or using `partition`, which does not keep the order.

**Remove shuffles, erase shrinks.**
