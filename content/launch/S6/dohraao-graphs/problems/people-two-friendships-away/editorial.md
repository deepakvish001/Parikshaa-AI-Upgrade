## Problem

**Count the students who share a friend with s but are not s or a friend of s.**

```text
Input   Output
7 7 1   4
1 2
1 3
2 4
3 4
3 5
2 6
3 7
```

Student 1 has friends 2 and 3. Through them we meet 4, 5, 6 and 7, so the count is 4. Student 4 is met twice but counted once.

## Understand The Problem

- Each friendship is a two-way edge between two students.
- A suggested student is exactly two edges away from `s`.
- If `s` has no friends, the answer is `0`.

> **Note:** A student who is both a friend and a friend of a friend is not suggested. The direct friendship wins.

## Coming Up With The Solution

### Example 1: a triangle with one tail

Take friendships 1-2, 1-3, 2-3 and 3-4 with `s = 1`. Friends of 1 are 2 and 3. From 2 we see 1 and 3, both already marked. From 3 we see 1, 2 and 4. Only 4 is new, so the answer is 1.

**Why this example?** The triangle shows that walking two steps often lands on people who must not be counted.

### Brute force

For each student, check every friend of `s` against the friendship list. With 50000 students and many friends of `s` this becomes billions of checks.

### Optimal

Keep for each student the list of friends. First mark `s` and all its friends. Then walk through the friends of every friend. When you meet an unmarked student, count it and mark it at once. Every friendship is looked at no more than twice.

## Writing The Solution

Read the input, call `countSuggestions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:people-two-friendships-away-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding one for every path. A student with three common friends is then counted three times.

**Mark before you count, and each person is counted only once.**
