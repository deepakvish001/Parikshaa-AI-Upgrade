## Problem

**For each part of the register, add up the distance from the first to the last call of every house.**

```text
Input           Output
7 4             9 4 1 0
4 2 4 4 2 7 4
1 7
2 5
3 4
5 6
```

In the whole register house 4 calls at 1, 3, 4 and 7, so its span is 6. House 2 calls at 2 and 5, span 3. The sum is 9.

## Understand The Problem

- A position is the place of an entry in the register, counted from 1.
- Only calls inside `l..r` matter. A call before `l` does not exist for that audit.
- The audits are all known before you answer, so you may answer them in any order.

> **Note:** A span depends on the first and last call inside the part, and these change with `l` and `r`. Storing spans directly is hard.

## Coming Up With The Solution

### Example 1: one house with three calls

One house calls at positions 2, 5 and 9. Its span is 9 - 2 = 7, which is (5 - 2) + (9 - 5). For the audit 3 to 9 only the gap from 5 to 9 is fully inside, giving 4.

**Why this example?** It shows that a span is a chain of small gaps, and a gap is either fully inside or does not count.

### Brute force

For each audit, walk from `l` to `r` and remember the first and last position of each house. This is up to 50000 steps for each of 50000 audits, about 2.5 billion.

### Optimal

Each gap between neighbouring calls of a house is a pair `(p, i)`. It counts when `l <= p` and `i <= r`. Sort the audits by `r`. Move `i` from 1 to n. When house of `i` called before at `p`, add `i - p` at position `p` in a Fenwick tree. Now the tree holds only gaps with `i <= r`, so the answer is the sum of positions from `l` to n: the total minus the prefix up to `l - 1`.

## Writing The Solution

Read the input, call `waitingSpan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repeat-callers-waiting-span-au-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: storing the gap at `i`. Then a gap that starts before `l` is counted.

**When both ends of a pair must be inside, sweep one end and ask about the other.**
