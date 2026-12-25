## Problem

**How do you build strips that share one field, take negative indexes and refuse writes outside?**

```text
Input          Output
4 6            2
SUB 1 1 3      OK
WATER 2 100    255
SET 2 -1 300   0 100 255 0
LAND           OUT
SET 2 2 9      255
GET 1 -2
```

The strip writes into bytes of the field, so `LAND` shows its watering. Index `2` of a two-plot strip is outside, so the write throws.

## Understand The Problem

- A strip and its parts are windows; only `copy` owns new land.
- The clamped view does the stopping and rounding.

> **Note:** a typed array quietly ignores a write outside itself, so the proxy must refuse it.

## Coming Up With The Solution

### Example 1: a window inside a window

Take five plots. `sub(1, -1)` covers plots `1` to `3`. Its `sub(1, 3)` covers plots `2` and `3`. Watering that by `10` changes two bytes, and all three strips show it. A `copy` made earlier still shows zeros.

**Why this example?** every window points at the same bytes, so nothing has to be passed around.

### Brute force

Store for each strip the list of field positions it covers and do every read and write through the field. It works, but you write the window arithmetic yourself, and copies need a second kind of strip.

### Optimal

A strip is a `Uint8ClampedArray` view wrapped in a proxy. `get`, `set` and `has` turn a number-like key into a position, adding the length to negatives. `sub` wraps `subarray`, `copy` wraps `slice`. Methods of the typed array, such as its iterator, are bound to the real view.

## Writing The Solution

Read the input, call `openStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(q * n).

Common mistake: using `slice` for `sub`: the values look right at first and the field never changes.

**Know which call gives a window and which gives a copy.**
