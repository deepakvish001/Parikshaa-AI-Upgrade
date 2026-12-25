## Problem

**How do you change a few items and still keep the old array?**

```text
Input            Output
3 2              anu bela chand
anu bela chand   anu bela chand
try 2 2          chand bela anu
keep 1 3
```

The first call swaps a seat with itself, so draft and plan match. The second swaps the ends and is kept.

## Understand The Problem

- A `try` must leave the current plan exactly as it was.
- A `keep` simply uses the draft from then on.

> **Note:** `const` stops you from giving the name a new array, not from changing the items of the array.

## Coming Up With The Solution

### Example 1: one swap on paper

Let `seats` be `p q r s`. The copy `[...seats]` is a second array with `p q r s`. Write `seats[3]` into index 1 of the copy and `seats[1]` into index 3. The copy reads `p s r q`, and `seats` still reads `p q r s`.

**Why this example?** the two arrays differ after the change, so they are really two arrays.

### Brute force

Make an empty array and push the right name for every seat, one by one. It is correct but longer than copying.

### Optimal

An array variable holds a reference. `[...seats]` builds a new array with the same items. Change the new one, and read the two names from the old one so that neither is lost.

## Writing The Solution

Read the input, call `trySwap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: `const draft = seats`, then changing `draft`; the current plan changes with it.

**A new name is not a new array.**
