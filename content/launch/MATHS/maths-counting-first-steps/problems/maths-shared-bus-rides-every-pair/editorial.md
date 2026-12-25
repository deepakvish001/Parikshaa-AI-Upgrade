## Problem

**Add up, over every pair of students, the number of buses both of them rode.**

```text
Input   Output
4 3     4
2 1 2
1 1
2 2 1
1 3
```

Bus 1 has students 1, 2, 3, which is 3 pairs. Bus 2 has students 1 and 3, which is 1 pair. Bus 3 has one rider. The sum is 4.

## Understand The Problem

- Each list is one student, but only the bus numbers matter for the sum.
- A bus is written at most once in one list.
- If nobody shares a bus, print `0`.

> **Note:** Double counting means counting the same things in two ways. Here the things are (pair of students, bus they share).

## Coming Up With The Solution

### Example 1: two buses

Let bus 5 have 4 riders and bus 9 have 3. Bus 5 makes 6 pairs and bus 9 makes 3 pairs. A pair in both buses is counted once for each, which is exactly what the sum asks. The sum is 9.

**Why this example?** It shows that a pair may appear under two buses, and that this is right, not a repeat.

### Brute force

Check every pair of students and compare their lists. With 100000 students there are about 5 billion pairs.

### Optimal

Look at all triples of the form (student x, student y, bus) where both rode the bus. Counting by pairs gives the sum we want. Counting by bus gives `r * (r - 1) / 2` for a bus with `r` riders. Both count the same triples, so they are equal. While reading the rides, the new rider of a bus makes one new triple with each earlier rider, so add `riders[bus]` and then increase it.

## Writing The Solution

Read the input, call `sharedRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shared-bus-rides-every-p-run]]

The time complexity is O(n + total rides + b) and the extra space is O(b).

Common mistake: using `r * (r - 1)`, which counts each pair twice, or a 32-bit sum.

**If pairs are too many, count from the other side.**
