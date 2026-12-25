## Problem

**Decide whether every row is full except perhaps the last, whose students are packed to the left.**

```text
Input   Output
5       YES
2 3
4 5
0 0
0 0
0 0
```

Rows of 1 and 2 students are full. The last row has students 4 and 5 under student 2, at the far left, so the answer is YES.

## Understand The Problem

- A place is where a student could stand, under some mentor.
- The last row may be partly empty, but only at its right end.
- A single head is already filled properly.

> **Note:** It is not enough that every mentor has a left junior before a right one. The rows must be filled across mentors too.

## Coming Up With The Solution

### Example 1: a leaf that comes too early

The head has juniors A and B. A guides nobody, B guides C on the left. In level order the places are A, B, empty, empty, C. C comes after an empty place, so the answer is NO.

**Why this example?** Every single mentor looks fine here, and only the row order shows the mistake.

### Brute force

Number the places like a heap: head 1, left 2p, right 2p + 1, and check that the largest number is n. It is correct, but in a long line the numbers have tens of thousands of bits.

### Optimal

Walk level by level with a queue, starting with the head. For each student look at the left place and then the right place. An empty place sets a flag. A student found while the flag is set means NO. Otherwise put the student in the queue. If the queue ends without trouble, the answer is YES.

## Writing The Solution

Read the input, call `isComplete`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mentor-chart-filled-pr-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only heights or leaf depths. They cannot see a hole in the middle of the last row.

**Complete means no node after the first gap in level order.**
