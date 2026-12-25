## Problem

**Count the seconds up to T with exactly k flashing cameras, and give the first one.**

```text
Input       Output
5 12 3      2 4
2 3 4 2 6
```

Seconds 4 and 8 get two flashes from gap 2 and one from gap 4, so exactly 3. Second 6 has 4 and second 12 has 5.

## Understand The Problem

- A camera with value `a` flashes at every multiple of `a`, starting at `a`.
- Equal values are different cameras and are counted each time.
- A camera with `a > T` never flashes during the night.

> **Note:** `k = 0` is allowed and asks for the seconds with no flash.

## Coming Up With The Solution

### Example 1: three cameras and ten seconds

Take `T = 10`, the values 2, 5 and 5, and `k = 2`. The value 2 adds 1 to seconds 2, 4, 6, 8 and 10. The value 5 has two cameras and adds 2 to seconds 5 and 10. Second 5 has 2 flashes, and second 10 has 3. The only second with exactly 2 is second 5, so the output is `1 5`.

**Why this example?** The equal cameras and the shared second show both traps.

### Brute force

For every second, test every camera. That is 500000 times 100000, or 5 · 10^10 tests.

### Optimal

Turn the question around: each camera tells which seconds it touches. Cameras with equal `a` touch the same seconds, so first count how many cameras have each value. Then for each value `d` that exists, walk `d, 2d, 3d, ...` up to `T` and add the count. The walk for `d` takes `T/d` steps, and the sum of `T/d` over all `d` is about `T ln T`. Finally scan the seconds once.

## Writing The Solution

Read the input, call `flashSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:the-blinking-street-cameras-run]]

The time complexity is O(n + T log T) and the extra space is O(T).

Common mistake: Walking the multiples once per camera. With many cameras of value 1 this is again 5 · 10^10.

**Group equal periods, then walk multiples.**
