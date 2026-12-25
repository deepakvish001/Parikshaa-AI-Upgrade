## Problem

**How do you pick the smallest roll among the fronts of many lines without looking at every line?**

```text
Input    Output
2 7      12 2
1 1 30   30 1
1 1 5    5 1
1 2 12   -1 -1
2
2
2
2
```

Roll 5 joins behind 30, so at first only 30 and 12 are candidates. 12 is served, then 30, and only now 5 can go. The last serve finds nothing.

## Understand The Problem

- A line keeps the order of joining.
- Only one student of each line is a candidate.
- A line can empty and fill again.

> **Note:** rolls are different, so the pair `{roll, line}` never ties on the roll.

## Coming Up With The Solution

### Example 1: a small number hidden at the back

Line 1 holds 40 then 2, line 2 holds 15. The candidates are 40 and 15, so 15 is served. Line 2 is empty and gives no new candidate. Next 40 is served, and then its line shows 2.

**Why this example?** a heap of all students would have served 2 first, which the rules forbid.

### Brute force

Look at the front of all `k` lines on every serve. With 60000 lines and about 30000 serves that is far more than a thousand million looks.

### Optimal

Keep one `queue<int>` for each line in a `vector`, and a min heap of pairs `{roll, line}` made with `greater<pair<int, int>>`. The heap holds exactly the fronts. A join adds to the heap only when the line was empty, because otherwise the front did not change. A serve takes the top, pops that line, and pushes the new front if the line still has someone. Every operation costs a logarithm.

## Writing The Solution

Make one `MessHall`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((k + q) log k) and the extra space is O(k + q).

Common mistake: pushing every joining student into the heap, which forgets that the lines are queues.

**The heap chooses between queues; each queue keeps its own order.**
