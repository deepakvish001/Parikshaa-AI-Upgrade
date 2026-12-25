## Problem

**Count the different points that lie on at least two ropes.**

```text
Input     Output
4         4
0 0 4 4
0 4 4 0
2 0 2 4
0 0 4 0
```

Ropes 1, 2 and 3 share `(2, 2)`, which is one bell. The bottom rope meets them at `(0, 0)`, `(2, 0)` and `(4, 0)`. So there are 4 bells.

## Understand The Problem

- A rope includes both of its ends.
- Many ropes through one point still give one bell.
- Two ropes never lie on top of each other.

> **Note:** A meeting point can have fraction coordinates such as `(1.5, 0.5)`.

## Coming Up With The Solution

### Example 1: two ropes and a middle point

Rope A goes from `(0,0)` to `(4,2)`, rope B from `(0,2)` to `(4,0)`. They cross where t = 1/2, so at `(2, 1)`. A third rope through `(2, 1)` would add two more pairs but no new bell.

**Why this example?** It shows that pairs and points are different counts.

### Brute force

Compute the point of every pair and search a list before adding it. With hundreds of thousands of points the search is far too slow.

### Optimal

For each pair use `den = cross(r, s)`. If it is zero the ropes can only meet end to end. Otherwise compare `t` and `u` with 0 and `den`, without dividing. The point is `((px·den + rx·t)/den, (py·den + ry·t)/den)`. Divide all three numbers by their gcd and keep `den` positive: equal points now have equal triples. Put them in a set, or sort and remove repeats.

## Writing The Solution

Read the input, call `countBells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bells-where-lantern-ropes-meet-run]]

The time complexity is O(n^2 log C) and the extra space is O(n^2).

Common mistake: storing floating coordinates. Two different points can differ by less than 0.00000001.

**A reduced fraction is a safe name for a point.**
