## Problem

**Build a store that keeps one fine for each book code, with put, get and remove.**

```text
Input       Output
6           -1
put 12 40   -1
put -7 15   40
put 12 55   15
get -7      55
remove 12   -1
get 12
```

Codes 12 and -7 are new, so both calls return -1. Saving 55 for code 12 returns the old 40. Removing code 12 returns 55, and asking again gives -1.

## Understand The Problem

- Each code has at most one fine.
- `put` returns what was there before, so a new code gives `-1`.
- A fine of `0` is a real fine, not a missing one.

> **Note:** Before writing, say the contract aloud: what each call returns when the code is missing.

## Coming Up With The Solution

### Example 1: two codes in one chain

Take 4 lists. Say codes 5 and 9 both go to list 1. Saving 5 with fine 2 and 9 with fine 6 puts two pairs in that list. Asking for 9 walks the list, skips 5 and finds 6. Removing 5 leaves only the pair of 9.

**Why this example?** Two codes in one list are normal. A store that keeps only one pair per place loses data here.

### Brute force

Keep every pair in one list and search it each time. With 100000 operations the list grows to tens of thousands of pairs, which means billions of comparisons.

### Optimal

Keep an array of short lists. Multiply the code by a large odd number and take the top bits to pick a list. The result is a valid index for negative codes too. Search only that list. When the entries pass three quarters of the number of lists, double the array and place every pair again. Chains stay short, so each call costs about one step.

## Writing The Solution

Make one `FineBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:library-late-fine-book-run]]

The time complexity is O(1) on average for each operation and the extra space is O(q).

Common mistake: losing the sign of the code, or using 0 to mean missing.

**A map is an array, a hash, a chain for collisions and a resize.**
