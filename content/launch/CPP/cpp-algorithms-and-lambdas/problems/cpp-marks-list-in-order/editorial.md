## Problem

**How do you put students in order of marks, highest first, with equal marks ordered by name?**

```text
Input       Output
3           bina 91
asha 72     chetan 85
bina 91     asha 72
chetan 85
```

The marks 91, 85 and 72 are all different, so names play no part and the list runs from 91 down to 72.

## Understand The Problem

- Every line of the list is one `Student` with two fields.
- Marks decide first. The name is looked at only when two marks are equal.

> **Note:** the order is downward for marks and upward for names.

## Coming Up With The Solution

### Example 1: two students tied at the top

Take `dev 80`, `cara 80` and `bela 60`. For dev and cara the marks are equal, so the names are compared: `cara` is before `dev`. For either of them against bela the marks differ, and 80 goes before 60. The list is cara, dev, bela.

**Why this example?** it uses both parts of the rule, and the tie is typed in the wrong order.

### Brute force

Look through all students for the one who should be first, move them to the front, and repeat with the rest. With `20000` students that is about two hundred million comparisons, far slower than needed.

### Optimal

`std::sort` already knows how to arrange a whole range quickly. It only needs to know one thing: given two students `a` and `b`, must `a` come before `b`? Write that answer as a lambda, a function with no name written right where it is used: `[](const Student& a, const Student& b) { ... }`. Inside, if the marks differ return `a.marks > b.marks`, otherwise return `a.name < b.name`. Pass it as the third argument of `sort`. The lambda must say false for two equal students, so use `>` and `<`, never `>=`.

## Writing The Solution

Read the input, call `arrange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(log n).

Common mistake: comparing only the marks, which leaves the order of equal students to chance.

**To sort your own way, give sort a lambda that answers who comes first.**
