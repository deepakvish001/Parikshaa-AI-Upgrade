## Problem

**How can a tag stay the same forever, even when the arrays around it change?**

```text
Input               Output
4                   1
make asha 3 4 5 6   2
fix 1 0 9           asha 4 5 6
show 1              asha 9 5 6
show 2
```

Tag `1` is made with `4 5 6`. The correction builds tag `2` with `9 5 6`. Showing both proves that the old tag was not touched.

## Understand The Problem

- `make` and `fix` each add one tag; no command changes a tag that exists.
- The program may write new numbers into the array it gave to an earlier tag.
- `show` reads only through `size()` and `code(i)`.

> **Note:** the class has no method that changes a tag.

## Coming Up With The Solution

### Example 1: one array, two tags

The program puts `3 3` in an array and makes a tag for Tara. Then it writes `8 1` into the same array and makes a tag for Kabir. If Tara's tag had only kept a reference, it would now read `8 1`. Because it cloned the array, it still reads `3 3`.

**Why this example?** it shows the difference between keeping an array and keeping a copy of it.

### Brute force

Copy the numbers one by one into a new array with a loop. It is right, and `clone()` does the same in one call.

### Optimal

Mark both fields `final`, so no method can point them somewhere else after the constructor. That is not enough for an array: `codes[0] = 9` is still allowed, by anyone who holds the array. So the constructor stores `codes.clone()`, a copy that only this tag knows. `withCode` never writes into its own array. It clones it, changes the clone and passes the clone to a new tag.

## Writing The Solution

Make one `LockerTag`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(q * k).

Common mistake: believing that `final` on an array field freezes its numbers. It freezes only the reference.

**Final fixes the reference; a copy protects the contents.**
