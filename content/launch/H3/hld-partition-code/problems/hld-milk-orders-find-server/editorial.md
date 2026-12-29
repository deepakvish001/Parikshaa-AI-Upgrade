## Problem

**Find the first point at or after a position on a circle, and measure how much of the circle belongs to each server.**

```text
Input          Output
10             m1 kamal
101 3          m7 gulab
kamal 2        m16 champa
gulab 1        champa holds 72
champa 2       gulab holds 2
find m1        kamal holds 27
find m7
find m16
share champa
share gulab
share kamal
```

`m16` sits at 97 and no point is that large. The circle closes, so the first point of all, `champa` at 21, takes it.

## Understand The Problem

- A key and a server use the same function, so everybody who knows the list of servers finds the same owner without asking.
- A point answers for the piece behind it: from just after the point before, up to itself.
- More points give a stronger machine more pieces, and so more keys.

> **Note:** The rule for two points on one position looks small, but without it two programs could send one order to different servers.

## Coming Up With The Solution

### Example 1: three points on a circle of 101

Points at 10 (`a`), 40 (`b`) and 90 (`a`). `b` holds 11 to 40, 30 positions. `a` holds 41 to 90, 50 positions, and 91 to 100 with 0 to 10, 21 positions. 30 + 50 + 21 = 101.

**Why this example?** The sum is a good check: every position has exactly one owner, also over the end.

### Brute force

Take single steps from the position until a point is met. Here it is at most 1012 steps; a real ring often has 2^32 positions or more.

### Optimal

Put the points into a dict from position to name, keeping the smaller name on a tie. Sort the positions once. `bisect_left` gives the first position that is not smaller than the key's; if there is none, take the first. For the shares, subtract from each point the one before it; the first point has the last one, less `size`, before it.

## Writing The Solution

Make one `Ring`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log p) per key, for p points and the extra space is O(p).

Common mistake: Leaving out the way round. The program is right for nearly all keys and wrong only past the last point, so a small test does not show it.

**On a ring a key belongs to the next point, and after the last comes the first.**
