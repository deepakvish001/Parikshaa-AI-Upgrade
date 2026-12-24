## Problem

**Find the first note that makes the set of notes impossible.**

```text
Input   Output
5 9     9
1 2 D
2 3 D
1 3 S
4 5 S
3 4 D
1 5 D
2 4 S
3 5 D
1 2 S
```

Notes 1 and 2 of the first sample already force parcels 1 and 3 together, and the next notes agree. Note 9 asks the opposite of note 1.

## Understand The Problem

- Only the order of the notes decides which is first.
- Two vans are two colours: `S` keeps the colour, `D` changes it.
- `0` means the whole list is possible.

> **Note:** Once a list of notes is impossible, adding notes cannot repair it.

## Coming Up With The Solution

### Example 1: three notes around three parcels

Notes are `1 2 S`, `2 3 D`, `1 3 S`. Parcel 1 gets van A, so parcel 2 gets A and parcel 3 gets B. Note 3 wants 1 and 3 together, but they differ. The answer is 3.

**Why this example?** The clash needs all three notes. No pair of parcels has two different letters.

### Brute force

Check the first 1 note, then the first 2, and so on. Each check is a full walk, about 4 × 10^8 steps in all.

### Optimal

The notes that can be obeyed form a front part of the list, so binary search its length. To check the first `k` notes, build links for them, give each untouched parcel van 0, and walk. A link copies the van for `S` and flips it for `D`. If a parcel already has the other van, the check fails. About 15 checks are enough.

## Writing The Solution

Read the input, call `firstBadNote`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-loading-note-that-cannot-run]]

The time complexity is O((n + m) · log m) and the extra space is O(n + m).

Common mistake: looking only for the same pair with two letters. Clashes can come through long chains.

**When more rules can only hurt, binary search on how many rules you take.**
