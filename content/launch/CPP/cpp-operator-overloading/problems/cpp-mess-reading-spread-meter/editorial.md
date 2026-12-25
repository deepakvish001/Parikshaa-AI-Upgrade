## Problem

**Which callable object reports the spread of its own last `k` readings?**

```text
Input   Output
1 5     0
2       5
1 1 4   2
1 1 9   0
1 1 7   4
1 1 7   4
2 1
```

With `k = 2` the windows are {4}, {4, 9}, {9, 7} and {7, 7}, giving `0`, `5`, `2`, `0`. The count and the total are both `4`.

## Understand The Problem

- `meter(x)` changes the meter; `meter()` only reads it, so it is `const`.
- A copied meter and its source go their own ways from then on.

> **Note:** the difference of two `int` values can be `2 * 10^9`, so compute it in `long long`.

## Coming Up With The Solution

### Example 1: a small window of three

Take `k = 3` and readings `5`, `1`, `4`, `2`. After `5` the spread is `0`. After `1` it is `4`. After `4` the window is {5, 1, 4}, still `4`. When `2` arrives, `5` is three places old and leaves; {1, 4, 2} has spread `3`.

**Why this example?** the answer can fall as well as rise, because old readings leave.

### Brute force

Keep the last `k` readings in a deque and search it for both ends on every call. With `k = 80000` and `80000` calls that is about `3 * 10^9` steps.

### Optimal

Overload `operator()` twice: with one argument to take a reading, with none to tell the count. Inside, keep a deque of candidates for the largest, with falling values, and one for the smallest, with rising values. A new reading removes the candidates it beats from the back, joins, and then the front is dropped if it is too old. Each reading enters and leaves once, so a call costs constant time on average. All of it is in members, so the default copy gives an independent meter.

## Writing The Solution

Make one `SpreadMeter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(m * k).

Common mistake: keeping the deques `static`, which makes every meter share one history.

**A function object is a function with its own private memory.**
