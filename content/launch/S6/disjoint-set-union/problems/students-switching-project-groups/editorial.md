## Problem

**Handle merges, moves and exits of students, and answer the size of a group and the number of groups.**

```text
Input   Output
4 6     2 2
1 1 2   1 3
1 1 3
2 1 4
4 2
3 4
4 1
```

Students 1, 2 and 3 are one group. Student 1 moves to 4, leaving 2 and 3 as a pair, with 2 groups in all. Then 4 starts a group alone, which makes 3 groups and leaves 1 by itself.

## Understand The Problem

- A move or an exit takes only one student.
- A group with no one in it disappears.
- Student numbers stay the same, only their place changes.

> **Note:** Removing a node from the tree would break the paths of the students below it.

## Coming Up With The Solution

### Example 1: the leader leaves

Students 5, 6 and 7 are in one group led by the node of 5. Student 5 leaves. The node stays as an empty seat so 6 and 7 still reach it. Its count drops from 3 to 2, and 5 sits on a new node with count 1.

**Why this example?** It shows that the departing student may be the one everybody points to.

### Brute force

Keep a label per student and scan all students to count and relabel. With 100000 students and 50000 events this is far too slow.

### Optimal

Separate the student from the node. Array node[x] says where x sits. Every leader stores how many real students its tree holds. To move x out, subtract 1 from the old leader, take a new node, and attach it to the target or leave it alone. Keep a running count of groups: down on a merge or when a count hits 0, up on a real exit. At most q new nodes are made.

## Writing The Solution

Read the input, call `groupLedger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:students-switching-project-gro-run]]

The time complexity is O(n + q · α(n + q)) and the extra space is O(n + q).

Common mistake: changing the parent of the old node, which drags other students along.

**You cannot cut a node out, but you can stop counting it.**
