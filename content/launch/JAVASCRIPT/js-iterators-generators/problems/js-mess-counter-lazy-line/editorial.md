## Problem

**How do you write map, filter and take so that tokens are pulled only when a value is needed?**

```text
Input         Output
6             20 2
1 2 3 4 5 6   40 4
3             pulled 4
keep 2 0
times 10
take 2
10
```

Token 1 is dropped, token 2 becomes 20. Token 3 is dropped, token 4 becomes 40. The take station now has its two values and closes, so only four tokens were pulled.

## Understand The Problem

- The number after each value is how many tokens had to be pulled for it.
- A station that drops a value simply asks for the next one.

> **Note:** once a `take` has given its `k` values, nothing before it is asked again.

## Coming Up With The Solution

### Example 1: the order of stations

Take tokens 3, 4, 5 with `take 2` and then `keep 2 0`. The take station passes 3, which the filter drops, and then 4, which passes. The filter asks for more, but the take station has given two values and ends. Token 5 is never pulled. With the stations the other way round, the filter would keep asking until it found two even numbers.

**Why this example?** the place of `take` changes the answer.

### Brute force

Make an array at every station and use `map`, `filter` and `slice`. The values are right, but every token leaves the box, so every count is wrong, and an endless source would never finish.

### Optimal

Each function is a generator with one `for...of` over its source. `lazyMap` yields `f(x)`, `lazyFilter` yields `x` when the test passes. `lazyTake` returns at once for `k = 0`; otherwise it yields, counts, and returns when the count reaches `k`, before the loop can ask the source again.

## Writing The Solution

Read the input, call `lazyTake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per pulled token and the extra space is O(m).

Common mistake: writing `if (given >= k) return` at the top of the loop body. The loop has already pulled one value too many by then.

**A lazy step takes one value only when one value is wanted from it.**
