## Problem

**Which two methods can swap and count in an array of any reference type?**

```text
Input             Output
3 3               2
ravi meena ravi   2
500 7 500         ravi meena ravi
count 1 ravi      7 500 500
swap 2 1 2
count 2 500
```

Two places hold `ravi`. Swapping places 1 and 2 of the rack moves the 500 but does not change how many 500s there are.

## Understand The Problem

- The commands use places from `1`; your methods get indexes from `0`.
- `int[]` would not fit `T[]`, so the rack is an `Integer[]`.

> **Note:** `count` asks about value, not about being the very same object.

## Coming Up With The Solution

### Example 1: a repeated costume

The rack is 900, 4, 900. `count` with 900 looks at three places: the first and third are equal to it, giving 2. `swap(rack, 0, 1)` saves 900, writes 4 into index 0 and the saved 900 into index 1.

**Why this example?** without the saved copy both places would hold 4.

### Brute force

Write `swapNames`, `swapNumbers`, `countNames` and `countNumbers`. The bodies are identical except for the type, so every change is made twice.

### Optimal

Put `<T>` before the return type. The compiler works out `T` from the arguments, so the caller writes only `swap(names, 0, 1)`. Swap with a `T` variable. Count with a loop and `item.equals(wanted)`, which `String` and `Integer` both define by value.

## Writing The Solution

Read the input, call `swap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: using `==`. It seems right for small numbers, because Java reuses `Integer` objects from -128 to 127, and then fails for 500 or for names read from input.

**One `<T>` before the method, and `equals` for values.**
