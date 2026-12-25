## Problem

**Count the houses reachable downwards from a pole when weak lines are gone.**

```text
Input       Output
5 3         11
1 1 2 2     6
5 2 8 4     15
1 2 3 4 5
2 4
2 6
1 1
```

Below pole 2 are poles 4 and 5 with lines 8 and 4. For w = 4 both hold: 11. For w = 6 only pole 4: 6.

## Understand The Problem

- Current never goes up to the parent.
- A line with strength `w` still works.
- Each question has its own w.

> **Note:** Going from strong to weak, lines are only added. All questions are known, so they can be taken in this order.

## Coming Up With The Solution

### Example 1: a path joined out of order

Take the path 1-2-3 with one house each, line 2-3 strength 9 and line 1-2 strength 5. At w = 9 pole 3 gives 1 to pole 2, so pole 2 reaches 2. At w = 5 pole 2 joins pole 1 and gives 2, so pole 1 reaches 3. If line 1-2 were the stronger one, joining 2-3 later would have to add to both poles 2 and 1.

**Why this example?** It shows that a join can change many ancestors, not only the parent.

### Brute force

Search below v for every question: up to 900 million steps.

### Optimal

reach(v) is the number of houses v can power. When the line above c is added, reach(c) is added to p and to every ancestor still joined to p, up to the top t of p's group. A DSU keeps the top. For the path add, put +x at p and -x at the parent of t; then a pole's gain is the sum over its subtree. An Euler tour makes a subtree a range, and a Fenwick tree sums it. reach(v) = h_v + that sum.

## Writing The Solution

Read the input, call `poweredHouses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:houses-still-powered-below-pol-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: asking the DSU for the group size. The group also has poles above v.

**A path add with point reads becomes two point updates and a subtree sum.**
