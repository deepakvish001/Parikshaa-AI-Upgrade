## Problem

**Find the earliest second at which every plate can be eaten.**

```text
Input   Output
2 10    27
2 15
5 4
```

Plate 2 first ends at 9, then plate 1 is picked up at 12 and ends at 27. The other order ends at 29.

## Understand The Problem

- Plate `i` can be picked up only at seconds of the form `d[i] + kL`.
- From a free moment `t` the wait is `(d[i] - t) mod L`.
- With `L` equal to 1 there is never any waiting.

> **Note:** In C++, Java and JavaScript make sure the remainder is not negative before you add the eating time.

## Coming Up With The Solution

### Example 1: a near miss

Let `L` be 10, with plates (0, 4) and (3, 1). Plate 1 first ends at 4, so plate 2 is missed and comes at 13: end 14. Plate 2 first ends at 4, then plate 1 comes at 10: end 14 too.

**Why this example?** Missing a plate by one second costs almost a whole round, so local choices are risky.

### Brute force

Try every order of the plates. With 16 plates there are about 20 trillion orders.

### Optimal

Call `done[set]` the earliest second at which exactly these plates are eaten. Being free earlier is never worse: you can simply wait, so only the earliest time of a set matters. To add plate `i`, wait `(d[i] - t) mod L` seconds and eat for `e[i]`. Every set is larger than the sets it comes from, so go through the masks in increasing order. The answer is the value of the full set.

## Writing The Solution

Read the input, call `lastBite`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:food-court-revolving-counter-p-run]]

The time complexity is O(2^n · n) and the extra space is O(2^n).

Common mistake: greedily taking the plate that arrives next. It may be long and make you miss a better one.

**When waiting never hurts, keep only the earliest finish time for each set.**
