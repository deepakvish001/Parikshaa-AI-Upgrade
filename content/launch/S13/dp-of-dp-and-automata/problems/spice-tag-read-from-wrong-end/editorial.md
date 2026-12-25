## Problem

**Count the tags whose reverse differs from k · x + c at t or fewer places.**

```text
Input       Output
2 4 2 1 1   4
```

In base 2, y = 2x + 1 just moves the digits one place and adds a 1. Among the tags 0000 to 0111, four differ from their reverse at one place only.

## Understand The Problem

- `y` must fit in `L` digits, so no carry may leave the highest place.
- Place i of `y` is compared with place i of the reversed tag, which is the digit at the other end of `x`.
- `L` goes up to 10^18.

> **Note:** Because c < k, every carry is smaller than k.

## Coming Up With The Solution

### Example 1: base 10 and the tag 2178

Take k = 4, c = 0. At the low end 4 · 8 = 32 writes 2 and carries 3. The first digit is 2, so this matches. At the high end 4 · 2 plus the inner carry must write 8 with no carry out, so we guess the inner carry 0. Next, 4 · 7 + 3 = 31 writes 1 and carries 3. At the other side 4 · 1 + 3 = 7 with no carry out: the guess is 3. Both meet with 3, so 2178 is good.

**Why this example?** The guess at the high end is checked only later, in the middle.

### Brute force

Trying all B^L tags dies at about 20 digits.

### Optimal

Read places in pairs from outside to inside. The state is (carry into the low part, carry the high part must send out, differences so far). For a pair choose the two digits and the guessed inner carry of the high digit; it must produce the promised carry. After L/2 pairs the low carry must be equal to the promise; an odd L puts one middle digit between them. There are at most 36 carry pairs and 4 counts, and every pair has the same moves, so matrix powers finish it.

## Writing The Solution

Read the input, call `riskyTags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-tag-read-from-wrong-end-run]]

The time complexity is O(k^6 · t^2 · log L + k^2 · B^2) and the extra space is O(k^4 · t + k · B).

Common mistake: forgetting the middle digit, which can be a different place and still has to pass the carry on.

**When a carry comes from the side you have not read, guess it and check the guess where the halves meet.**
