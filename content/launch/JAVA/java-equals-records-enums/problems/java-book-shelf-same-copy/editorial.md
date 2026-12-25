## Problem

**How do you make a `HashSet` treat two `Book` objects with the same title and edition as one book?**

```text
Input     Output
4         new
Gita 1    new
Gita 2    old
Gita 1    new
Atlas 1   3
```

`Gita 1` is new, `Gita 2` is new because the edition differs, the second `Gita 1` is old, and `Atlas 1` is new. Three different books remain.

## Understand The Problem

- Every slip makes a new object, so "the same object" never happens.
- Both fields decide equality, and capital letters matter.

> **Note:** the parameter of `equals` is `Object`, not `Book`; with `Book` you only add another method that the set never calls.

## Coming Up With The Solution

### Example 1: two editions on one shelf

Add `Kosh 2`: the set is empty, so it prints `new`. Add `Kosh 3`: the title is equal but the edition is not, so `equals` says false and it prints `new`. Add `Kosh 2` again: the set computes the hash code, finds the first book there, `equals` says true, and it prints `old`. The size is two.

**Why this example?** it shows that the hash code leads to the right place and `equals` makes the final decision.

### Brute force

Keep a list and compare every new slip with each stored slip. It is correct, but with 20000 different slips it needs about 200 million comparisons.

### Optimal

A `HashSet` first calls `hashCode` to choose a small box, then calls `equals` only inside that box. So equal objects must give the same hash code. In `equals`, return false for anything that is not a `Book` (`instanceof` is also false for `null`), then compare the edition with `==` and the title with `equals`. In `hashCode`, return `Objects.hash(title, edition)`. Both methods use the same two fields, and `@Override` lets the compiler catch a wrong signature.

## Writing The Solution

Make one `Book`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `equals` alone. Then two equal books may get different hash codes, land in different boxes, and both stay in the set.

**Override `equals` and `hashCode` together, over the same fields.**
