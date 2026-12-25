## Problem

**Split the pegs, in order, into the fewest groups that each fit inside a circle of radius R.**

```text
Input   Output
4 3     2
0 0
2 1
10 10
10 13
```

The first two pegs are close and share one station. The third peg is far from them, so a second station takes the last two.

## Understand The Problem

- A station may stand at any real point.
- A group is consecutive pegs: order matters.
- A group fits when its smallest enclosing circle has radius at most R.

> **Note:** If a group fits, every part of it fits too.

## Coming Up With The Solution

### Example 1: a short walk with one jump

Take R = 3 and pegs (0,0), (6,0), (3,1), (20,0). The first two are exactly 6 apart and fit with the station at (3,0). The third is at distance 1 from it, so it joins. The fourth does not, so it gets a second station. The answer is 2.

**Why this example?** It shows the boundary case: a peg at distance exactly R is served.

### Brute force

Check every group with all circles through two or three of its pegs, then pick the best split. This works only for about ten pegs.

### Optimal

Since parts of a good group are good, taking the longest first group is never worse. To find its end, try lengths that grow by 1, 2, 4, 8 and then halve the step, so a group of length L costs about L log L. Test one length with the randomised smallest circle: add pegs in random order and rebuild only when a peg falls outside. Keep the centre as a fraction, so every test uses whole numbers only.

## Writing The Solution

Read the input, call `fewestStations`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-base-stations-for-surve-run]]

The time complexity is O(n log n) expected and the extra space is O(n).

Common mistake: binary searching over all remaining pegs for every group. With many short groups this costs about n times n.

**When the answer may be short, search for it by doubling, not from the whole range.**
