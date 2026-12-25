## Problem

**Give sets A and B so that all same and different rules hold, with as few set A papers as possible.**

```text
Input   Output
5 3 1   3
1 2 1
2 3 0
4 5 1
3 A
```

Students 1, 2 and 3 are linked. Student 3 has A, so 2 has A and 1 has B. Students 4 and 5 must differ, so exactly one of them has A. The total is 3.

## Understand The Problem

- `w` = 1 means different sets and `w` = 0 means the same set.
- Papers already given cannot change, and they are counted.
- Print -1 if even one group cannot be satisfied.

> **Note:** Inside one group, choosing one student fixes all the others.

## Coming Up With The Solution

### Example 1: a chain with a forced end

Take 4 students with rules 1-2 different, 2-3 same, 3-4 different. Mark 1 as side 0, then 2 and 3 are side 1 and 4 is side 0. Each side has 2 students. If student 4 already has A, side 0 is set A, so the answer is 2.

**Why this example?** Both sides have equal size here, so the given paper decides which students get A but not how many.

### Brute force

Try all 2^n ways. Even 40 students are far too many.

### Optimal

Walk each group with BFS and give a neighbour the side `side XOR w`. If a coloured neighbour has the wrong side, the rules clash. Each given paper says which of the two orientations is needed; two different demands clash too. With a demand, count the students on that side. Without one, count the smaller side. Add up the groups.

## Writing The Solution

Read the input, call `fewestA`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-hall-sets-fewest-of-paper-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: taking the smaller side even when a student of the group already holds a paper.

**A group of same or different rules has just two states, so check both at once.**
