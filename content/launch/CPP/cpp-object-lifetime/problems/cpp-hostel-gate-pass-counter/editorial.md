## Problem

**Which class knows how many of its objects exist and how many new ones were ever made?**

```text
Input   Output
5       1 1 1
1       2 1 1
2 1     1 1
3 1     2 2 2
1       3 2 2
2 2
```

Pass 1 is issued and duplicated, so two papers are out and one pass was issued. Tearing the first paper leaves one. A new issue gets number 2, and duplicating it gives three papers out.

## Understand The Problem

- `out` follows objects: it rises with every construction and falls with every destruction.
- `issued` only rises, and only for a brand new pass.

> **Note:** the copy that C++ writes for you touches no static counter.

## Coming Up With The Solution

### Example 1: a tear between two issues

Issue a pass: `made` becomes 1 and `alive` 1. Tear it: the destructor makes `alive` 0, while `made` stays 1. Issue again: the number is `++made`, which is 2, and `alive` is 1. Had the number come from `alive`, it would be 1 once more.

**Why this example?** the two counters answer different questions and must not be mixed.

### Brute force

Keep the counts in `main` and change them next to every request. It works until a copy is made somewhere you did not think of, such as inside a container or a function call.

### Optimal

A `static` member exists once for the whole class. Give the class `alive` and `made`, define both outside the class, raise `made` only in the plain constructor, raise `alive` in both constructors and lower it in the destructor. Static functions read them without any object.

## Writing The Solution

Make one `GatePass`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: forgetting the copy constructor, so duplicates are destroyed although they were never counted.

**Every construction needs one plus, every destruction one minus, and copies are constructions too.**
