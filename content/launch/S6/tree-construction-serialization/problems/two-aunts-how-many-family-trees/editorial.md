## Problem

**Count the trees that give both lists.**

```text
Input       Output
5           4
1 2 3 4 5
3 2 5 4 1
```

Persons 2 and 4 each have one child that can hang on either side, so there are 2 times 2 trees.

## Understand The Problem

- The first list is head, left, right.
- The second list is left, right, head.
- With two children the order shows which is left. With one child it does not.

> **Note:** The lists are always possible, so you only count the free choices.

## Coming Up With The Solution

### Example 1: a chain of three

Take 7 8 9 and 9 8 7. Person 7 is followed by 8, and 7 comes right after 8 in the second list, so 8 is its only child. The same holds for 8 and 9. There are two free choices, so 4 trees.

**Why this example?** A chain is the case with the most free choices.

### Brute force

Build every tree shape with n people and compare the lists. The number of shapes grows very fast, so it only works for about ten people.

### Optimal

The next name in the first list is the first child of p, if p has one. It is the only child exactly when p is named right after it in the second list. Note the position of every name, check each neighbouring pair, and double for every single child, taking the remainder each time.

## Writing The Solution

Read the input, call `countFamilies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-aunts-how-many-family-tree-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the remainder. A chain of 100000 people gives a power far too large for any number type.

**Only a single child leaves its side unknown.**
