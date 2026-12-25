## Problem

**Make two admission forms equal when they describe the same child.**

```text
Input               Output
3 3                 True False
Asha 5 9000000001   1
Ravi 5 9000000002   False
ASHA 5 9000000003   2
E 1 3
F 3
T 1 1
```

`Asha` and `ASHA` are both in class 5, so forms 1 and 3 are equal and the first match of form 3 is form 1. A tuple is not a form. Two forms equal form 1, so the last line is 2.

## Understand The Problem

- Equality looks at the class and the name without caring about capitals.
- The phone number is ignored.
- `count` and `index` use your equality, so nothing else has to be written.

> **Note:** after a promotion the answers change, because equality reads the present class.

## Coming Up With The Solution

### Example 1: one class apart

Take forms `Neha 6` and `neha 7`. Lowered, the names agree, but 6 and 7 differ, so they are not equal. Promote the first. Both are now in class 7: `==` gives True, `!=` gives False, and counting either one gives 2.

**Why this example?** it shows that equality is decided again at every comparison.

### Brute force

You could store a key of lowered name and class beside every form and compare keys. A stored key goes stale after a promotion unless you remember to update it.

### Optimal

Without `__eq__`, two objects are equal only when they are the very same object. `__eq__(self, other)` replaces that rule. First check that `other` is a `Form`; if not, return `NotImplemented`, and Python then answers False. Otherwise return whether the classes are equal and the lowered names are equal. Python derives `!=` from it, and the list methods call it.

## Writing The Solution

Make one `Form`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(n).

Common mistake: reading `other.cls` without the type check, which crashes on a tuple.

**Say what equal means once, and Python uses it everywhere.**
