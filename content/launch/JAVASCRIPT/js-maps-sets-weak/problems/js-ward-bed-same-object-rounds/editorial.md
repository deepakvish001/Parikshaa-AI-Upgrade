## Problem

**How can sets of bed objects be compared when each bed is named by two numbers?**

```text
Input           Output
2               3-4
3 1 2 3 4 1 2   1-2
2 3 4 5 6       5-6
1 5 6           3
1 1 2           none
                5-6
                1-2
                3
```

On day 1 the names 1-2 and 3-4 make two objects, and 5-6 makes the third. On day 2 the same names come back, and the book hands out the old objects.

## Understand The Problem

- Repeats in a list are removed by the `Set` itself, but only if the objects are the same.
- The count of objects must grow only for a bed never seen before.
- The order of each group follows one of the input sets.

> **Note:** the program counts objects across days, so the book must remember.

## Coming Up With The Solution

### Example 1: two beds that look alike as text

Ask for ward 2 bed 11 and ward 21 bed 1. Glued without a space both give the text 211 and one object, which is wrong. With a space the keys are `2 11` and `21 1`, so two objects come out.

**Why this example?** a key must tell different inputs apart.

### Brute force

Keep lists of number pairs and search the other list for every bed. It is right, but two lists of 15000 beds mean over two hundred million comparisons.

### Optimal

Keep a `Map` from the text `ward no` to the frozen object. `bed` returns the stored object or makes and stores one. After that, `Set.has` works on objects. Walk `morning` once, sending each bed to "both" or "morning only", then walk `night` for the rest.

## Writing The Solution

Make one `BedBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total beds) and the extra space is O(total beds).

Common mistake: returning a fresh object each time and expecting `has` to compare contents.

**Set algebra on objects works only when equal means the very same object.**
