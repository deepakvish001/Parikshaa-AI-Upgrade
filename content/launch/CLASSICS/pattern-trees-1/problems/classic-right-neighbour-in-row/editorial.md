## Problem

**For every person in the chart, find who stands just right of them in the same row.**

```text
Input   Output
6       0 3 0 5 0 0
2 3
4 0
0 5
0 6
0 0
0 0
```

The director is alone. In row 2, person 3 is right of person 2. In row 3, person 4 belongs to 2 and person 5 belongs to 3, so 5 is right of 4. Person 6 is alone.

## Understand The Problem

- A row is all people at the same depth, listed from left to right.
- A neighbour can have a different boss, even one far away in the row above.
- `0` means the person is last in the row.

> **Note:** A person with one assistant, or none, is normal. The chart need not be full.

## Coming Up With The Solution

### Example 1: a gap in the middle of a row

Take person 1 with assistants 2 and 3, person 2 with assistant 4, and person 3 with assistant 5. Walk row 2: at 2 you meet 4, so it is the head of row 3. Move to 3 through the link and meet 5. Link 4 to 5.

**Why this example?** The two new neighbours have different bosses, and only the link between 2 and 3 takes you from one boss to the other.

### Brute force

For each row, walk the chart again from the director and collect that depth. A chain of 80000 people has 80000 rows, which gives about 3 billion steps.

### Optimal

A linked row is already a list. Stand on its head and follow the links. For every assistant you meet, left before right, link the previous assistant to this one. Remember the first one as the head of the next row. Stop when a row gives no assistant.

## Writing The Solution

Read the input, call `neighbours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-right-neighbour-in-row-run]]

The time complexity is O(n) and the extra space is O(1) besides the answer.

Common mistake: looking only at the assistants of the very next boss. That boss may have none, and the neighbour is further along.

**A finished row is the queue for the row below it.**
