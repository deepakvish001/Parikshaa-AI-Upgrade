## Problem

**Cut the list into editions to count as many shop and edition pairs with exactly two advertisements as possible.**

```text
Input         Output
6             3
1 2 1 2 1 1
```

The cut 1 2 1 2 | 1 1 gives 2 points and then 1 point.

## Understand The Problem

- Each advertisement is in exactly one edition.
- A shop with three or more advertisements in an edition gives no point there.
- The same shop can score in several editions.

> **Note:** The value of an edition can fall when it grows, so neither longer nor shorter is always better.

## Coming Up With The Solution

### Example 1: the third advertisement

Take 2 2 2. One edition of all three scores 0, but cutting after the second gives 1.

**Why this example?** It shows that a third advertisement removes the point.

### Brute force

best[i] tries every start and counts the shops while walking back. This is about 5 billion steps for 10^5 advertisements.

### Optimal

Keep in slot j the number best[j] plus the value of the edition j+1..i. When advertisement i arrives with earlier places p1, p2, p3 of its shop, cuts from p1 on see one copy, so nothing changes. Cuts in [p2, p1) now see two, so add 1. Cuts in [p3, p2) now see three, so subtract 1. Lower cuts saw at least three already. best[i] is the maximum of all slots.

## Writing The Solution

Read the input, call `maxPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:newspaper-editions-with-paired-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the subtraction, or shifting a range end by one.

**Track how each new element changes the value for every cut point, not the value of every segment.**
