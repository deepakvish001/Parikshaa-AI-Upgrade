## Problem

**How do you group amounts by any label and keep the order of first appearance?**

```text
Input     Output
4         2
east 50   east 75 50 20 5
east 20   west 10 10
west 10
east 5
```

`east` is seen first and gets 50, 20 and 5, which total 75. `west` comes second with 10.

## Understand The Problem

- A label is always a string, even when it looks like a number.
- The order of groups and the order inside a group both follow the book.

> **Note:** some labels are names that objects already use.

## Coming Up With The Solution

### Example 1: three records

Take `9`, `2`, `9` with amounts 4, 6, 1. The first value is an empty `Map`. Label `9` is new, so it gets an array and 4 goes in. Label `2` is new and gets 6. Label `9` exists, so 1 is pushed. The order of the groups stays `9`, then `2`.

**Why this example?** a plain object would have listed `2` first.

### Brute force

Keep a list of pairs and search it for each record. With 50000 different labels that is more than a thousand million comparisons.

### Optimal

Use `reduce` to turn the book into a `Map`. For each record, create an empty array if the label is new, push the amount, and return the same `Map`. A `Map` compares keys as values, has no inherited keys and remembers the order in which keys were added. Each record costs constant time on average. Returning the same `Map` avoids copying it at every step.

## Writing The Solution

Read the input, call `groupByLabel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `{}` as the collection. `__proto__` changes the prototype, `constructor` already exists, and number-like keys jump to the front.

**When keys come from people, group into a `Map`.**
