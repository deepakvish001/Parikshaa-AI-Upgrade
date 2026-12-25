## Problem

**Find the fewest boats that together light every side of a convex island.**

```text
Input   Output
4 3     2
0 0
4 0
4 4
0 4
6 -2
6 6
-2 6
```

The square has four sides. Each corner boat lights two sides next to each other, and two opposite ones give all four.

## Understand The Problem

- A side is lit only from strictly outside its line, so all tests are exact integer cross products.
- The lit sides of one boat form one unbroken run on the circle of sides.
- `-1` means that some side is in no run.

> **Note:** Testing all boats against all sides is 400 million tests. We need the two ends of each run quickly.

## Coming Up With The Solution

### Example 1: five stretches on a circle of eight sides

Number the sides 0 to 7. Take the runs 0-1, 2-3, 3-5, 6-7 and 7-2. A greedy from side 0 takes 0-1, then 2-3, then 3-5, then 6-7: four boats. A greedy from side 3 takes 3-5, then 6-7, then 7-2: three boats.

**Why this example?** It shows that the starting side of the greedy matters on a circle.

### Brute force

Test every side for every boat, then try sets of boats. This is far too slow at these limits.

### Optimal

Find one lit side: split the island into triangles from corner 0 and search the wedge holding the boat. Find one dark side: shoot a ray from the boat through an inner point and take the side where it leaves. Between a dark side and a lit side the answer changes once, so two binary searches give the ends of the run. Now let `reach[i]` be the farthest point a run starting at or before `i` gets to, on a doubled circle. From every start, jump with binary lifting until one full turn is covered.

## Writing The Solution

Read the input, call `fewestLamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:light-every-side-of-island-run]]

The time complexity is O((n + m) log n) and the extra space is O(n log n).

Common mistake: running the greedy from side 0 only, or counting a boat on a side's line.

**A convex shape seen from outside shows one unbroken arc.**
