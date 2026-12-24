## Problem

**Read the guide's notes and give the parent of every spot.**

```text
Input               Output
9                   0 1 2 1
1 1 1 0 0 0 1 0 0
```

Spots 2 and 3 form the left side under spot 1. Spot 4 comes after all of that is closed, so it hangs on the right of spot 1.

## Understand The Problem

- A `1` is a real spot, and a `0` is a trail that is not there.
- After a `1` come its whole left part and then its whole right part.
- Spots are numbered in the order of their `1`, and the first one has parent `0`.

> **Note:** The notes have no spot numbers for parents. The order of writing carries all of that.

## Coming Up With The Solution

### Example 1: a right trail after a short left one

Take the notes 1 1 0 0 1 0 0. Spot 1 is written. Spot 2 goes into its left place. Two zeros close both places of spot 2. The next `1` is spot 3, in the right place of spot 1. The parents are 0 1 1.

**Why this example?** Spot 3 is not under spot 2, although spot 2 was written just before it. This is the case that simple guesses get wrong.

### Brute force

A recursive reader makes a spot for each `1` and then calls itself twice. It is correct, but with 100000 spots in one line the calls go very deep and may crash.

### Optimal

Think of every spot as having two empty places. The next note always fills the newest empty place, so keep the owners of these places on a stack. Start with one place owned by `0`. Each note pops one owner. For a `1`, save that owner as the parent and push the new spot twice.

## Writing The Solution

Read the input, call `spotParents`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forest-trail-notes-find-parent-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: taking the previous spot as the parent. That works only while the walk goes down, and fails after it comes back.

**A preorder record with gap marks can be read with a stack of empty places.**
