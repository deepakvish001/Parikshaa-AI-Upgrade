## Problem

**How does a function add to a bin that belongs to `main`, and keep it from going below zero?**

```text
Input   Output
10 20   15 20
3       15 12
1 5     12 12
2 -8
1 -3
```

Wheat starts at 10 and rice at 20. Pouring 5 into wheat gives 15. Taking 8 from rice gives 12. Taking 3 from wheat gives 12.

## Understand The Problem

- `&wheat` means "where `wheat` lives". The function receives that place in `bin`.
- `*bin` means "the number at that place". Writing to it changes `wheat` itself.
- A negative `kg` is a removal, and the weight stops at zero.

> **Note:** C passes copies. A function given only `wheat` could change its own copy and nothing else.

## Coming Up With The Solution

### Example 1: taking too much

Let a bin hold 6 and `kg` be -10. First `*bin = *bin + kg` stores -4 in the caller's variable. The check `*bin < 0` is true, so `*bin = 0` runs. `main` now sees 0. With `kg` equal to 2 after that, the bin holds 2.

**Why this example?** it shows both rules, writing through the address and stopping at zero.

### Brute force

One could write a function that takes the weight, returns the new one, and lets `main` store it. That works for one value, but the signature here returns nothing. Changing the parameter `kg` or a local copy of `*bin` has no effect outside the function.

### Optimal

The address of the right bin arrives in `bin`, so the same function serves wheat and rice. Add `kg` to `*bin`. If the result is negative, set `*bin` to 0. Nothing has to be returned, because the change is already in the caller's variable. Each call takes constant time.

## Writing The Solution

Read the input, call `changeBin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `int w = *bin; w += kg;` and never storing `w` back, so the bin never changes.

**`&` gives the address, `*` goes to it.**
