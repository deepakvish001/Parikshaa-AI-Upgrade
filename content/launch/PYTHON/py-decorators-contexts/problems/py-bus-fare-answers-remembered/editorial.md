## Problem

**Which decorator runs a function only once for each set of arguments it can answer?**

```text
Input   Output
3       3 4 0 0
W 3     3 4 0 0
W 3     23 4 1 0
F 2 5
```

The first `ways(3)` runs the body four times, for 3, 2, 1 and 0. The second one finds the answer stored. The fare runs once.

## Understand The Problem

- The counts show every real run of a body.
- `ways` calls its own decorated name, so inner calls use the cache too.
- A raising call leaves nothing behind.

> **Note:** many answers here are `0`, and they must be remembered like any other.

## Coming Up With The Solution

### Example 1: a zero answer

Ask `fare(4, 4)` twice. The first time `(4, 4)` is not a key, so the body runs and `0` is stored. The second time the key is there, and `0` comes back without a run. A test such as `if not cache.get(args)` would run the body again.

**Why this example?** it separates "no answer stored" from "the stored answer is zero".

### Brute force

Call every function each time. The answers are right but the counts are not, and `ways(300)` without stored values would make far more calls than any computer can finish.

### Optimal

Make a dictionary inside `memo`, so each decorated function has its own. The key is the tuple `args`, which keeps the order. If the key is missing, call `fn` and store the result; an exception leaves before the store. Return the stored value.

## Writing The Solution

Read the input, call `memo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(q + n).

Common mistake: keeping one dictionary for all functions; `ways(4)` and `bay(4)` then share a key.

**Cache by the full argument tuple, one cache per function.**
