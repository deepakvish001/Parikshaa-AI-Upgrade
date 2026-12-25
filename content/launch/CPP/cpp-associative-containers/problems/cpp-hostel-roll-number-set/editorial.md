## Problem

**How do you get every roll number of the register once, in increasing order?**

```text
Input             Output
6                 3
12 7 12 30 7 12   7 12 30
```

The six entries hold only three different rolls. 12 was written three times and 7 twice; both stay once. Walking the set gives 7, 12, 30.

## Understand The Problem

- An entry is a roll number, and the same student may appear many times.
- The order of the entries does not matter for the answer.
- An empty register gives an empty set.

> **Note:** a second signature changes nothing; it does not remove the student.

## Coming Up With The Solution

### Example 1: a short evening

Take the entries 5, 2, 5, 9. The set starts empty. Insert 5: it holds 5. Insert 2: it holds 2, 5, with 2 placed before 5 by the set itself. Insert 5 again: it is already there, so nothing happens. Insert 9: the set holds 2, 5, 9. Its size is 3.

**Why this example?** one value repeats and one arrives out of order, the two things the set handles for you.

### Brute force

Keep a `vector`, search it before adding a roll, and sort it at the end. With 100000 different rolls the search alone makes about five thousand million comparisons, far too slow.

### Optimal

A `set<int>` is a container that keeps its values sorted and never holds two equal ones. Call `insert` for each entry. Each insert walks down a balanced tree, so it takes about 17 steps even with 100000 values. When all entries are in, `size()` is the number of students and a range `for` loop visits them from the smallest up.

## Writing The Solution

Read the input, call `presentList`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(d).

Common mistake: erasing a roll when it shows up again, as if the second signature meant the student left.

**When you need each value once and in order, put them in a `set`.**
