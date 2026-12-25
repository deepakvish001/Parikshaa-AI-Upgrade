## Problem

**Which function returns the longer of two register names without copying either of them?**

```text
Input               Output
3 2                 2 meenakshi
ravi meenakshi om   1 ravi
1 2
3 1
```

In the first question `ravi` has 4 letters and `meenakshi` has 9, so position 2 comes back. In the second, `om` has 2 letters and `ravi` has 4, so the answer is `ravi` at position 1.

## Understand The Problem

- The position is found from where the returned string lives, so a copy shows as `0`.
- Equal lengths always give the first argument, name `i`.

> **Note:** longer means more letters, not later in the dictionary.

## Coming Up With The Solution

### Example 1: a tie

Take the register `kiran` and `pooja` and ask `2 1`. Now `a` is `pooja` and `b` is `kiran`. Both have 5 letters, so `b` is not strictly longer and the function returns `a`. The returned reference is the second entry of the register itself, so the program prints `2 pooja`. Asking `1 2` would print `1 kiran`.

**Why this example?** the answer depends on which name is passed first.

### Brute force

Declare the return type as `string` and give back a copy. The letters printed are correct, but the string is a new temporary one, so the program cannot find it in the register. Copying long strings again and again is also wasted work.

### Optimal

A `const string&` parameter is a read-only other name for the caller's string. Returning `const string&` passes one of those names back. It is safe here because the register outlives the call: the reference never points to something local to the function. Return `b` only if `b.size() > a.size()`, otherwise `a`.

## Writing The Solution

Read the input, call `longerName`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L) and the extra space is O(1).

Common mistake: comparing the strings with `>`, which orders them like a dictionary, so `zz` would beat `aaaaa`.

**To read and hand back a big object without copying it, use a const reference.**
