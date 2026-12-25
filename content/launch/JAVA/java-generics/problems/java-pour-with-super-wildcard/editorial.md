## Problem

**How can one method move vehicles between lines of different but related types?**

```text
Input     Output
6         2
A 11      1
A 12      13
O 21      -
A 13      -
M 0 3 2   11 12
M 1 4 5   21
```

The bus bay holds `Bus`, so AC buses `11` and `12` may go there. The ordinary gate has only bus `21`, so asking for five moves one.

## Understand The Problem

- `from` produces vehicles, so it is `? extends T`.
- `to` consumes them, so it is `? super T`.
- Order is kept: the front leaves first and joins at the back.

> **Note:** `from.size()` changes while you move, so it cannot be the loop limit.

## Coming Up With The Solution

### Example 1: a small shed

The shed holds `4 6 8` and the ground is empty. With `k` `2`, take `4` and add it to the ground, then take `6`. The count is `2`, so stop. The shed keeps `8`, the ground is `4 6`, and the method returns `2`. A second call with `k` `2` moves only `8` and returns `1`.

**Why this example?** the first call stops at `k`, the second because the line is empty.

### Brute force

Use array lists and always remove index `0`. It gives the same result, but every removal moves all the vehicles behind it.

### Optimal

Loop while fewer than `k` were moved and `from` is not empty. `pollFirst()` on a `Deque<? extends T>` gives a `T`, and a `Deque<? super T>` accepts a `T`, so no cast is needed. The compiler picks `T` for each call, for example `Bus` when AC buses go to the bay. A wrong direction, like the ground to the shed, would not compile.

## Writing The Solution

Read the input, call `shift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `moved < from.size()` as the loop test, which moves only about half of the line.

**Read from `extends`, write into `super`.**
