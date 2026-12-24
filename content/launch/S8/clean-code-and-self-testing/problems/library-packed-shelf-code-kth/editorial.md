## Problem

**Find the k-th letter of the shelf without writing the shelf out.**

```text
Input        Output
A2(B3(C))D   C
8
```

The shelf is ABCCCBCCCD: A, then BCCC twice, then D. The 8th letter falls in the second BCCC, and it is C.

## Understand The Problem

- A number repeats only the bracket right after it.
- `k` counts from 1.
- The answer is `-` when `k` is past the end.

> **Note:** The shelf can have 10^18 books, so it must never be built. Only lengths are stored.

## Coming Up With The Solution

### Example 1: one bracket with a letter after it

Take 3(AB)C and k = 4. The bracket has one copy of 2 books and 6 in all. Offset 3 is inside it, and 3 % 2 is 1, so the letter is the second of AB: B.

**Why this example?** The remainder jumps over all the earlier copies in one step.

### Brute force

Build the whole string. With 10^18 books this needs more memory and time than any computer has.

### Optimal

Read the code once with a stack and store for every bracket its parts, the length of one copy and the repeat count. Then set the offset to `k - 1`. In the current group, subtract whole parts that lie before the offset. When the part holding it is a bracket, take the offset modulo one copy and go inside. No recursion is needed, so deep nesting is safe.

## Writing The Solution

Read the input, call `kthBook`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-packed-shelf-code-kth-run]]

The time complexity is O(n), n is the length of the code and the extra space is O(n).

Common mistake: using `int` for lengths, or forgetting the `- 1` before the remainder.

**Store sizes, not contents.**
