## Problem

**Drop as many arrows as possible while every station still reaches everything it reached before.**

```text
Input     Output
6 2 4     2
3 1 2 3
3 4 5 6
1 4
1 5
5 3
4 3
```

The arrow 1 to 5 has the detour 1, 4, 5, and the arrow 4 to 3 has the detour 4, 5, 3. No other arrow has a detour, so 2 arrows can go.

## Understand The Problem

- Line arrows and walkways are treated alike: both kinds may be dropped.
- A walkway may join two stations of the same line.
- Every station is on exactly one line, and there are at most 20 lines.

> **Note:** If a station reaches place 3 of a line, it also reaches places 4, 5 and so on. So one number per line says everything about that line.

## Coming Up With The Solution

### Example 1: a line arrow that can go

Take the line 1, 2 and the single station 3, with walkways 1 to 3 and 3 to 2. The line arrow 1 to 2 has the detour 1, 3, 2. Both walkways are needed. The answer is 1.

**Why this example?** It is tempting to look only at the walkways, but here only the line arrow is spare.

### Brute force

For each arrow, search the metro without it. With 90000 arrows and searches over 40000 stations this is billions of steps.

### Optimal

Take an arrow `u` to `v` that has a detour. No way leads back, so its detour never needs an arrow that itself needs `u` to `v`. Hence all arrows with a detour can go together, and we only count them. Go backwards in travel order. For station `u` look at its arrows by the travel order of their ends: a detour to `v` starts with an end that comes before `v`. If the table of `u` already shows a place at or before `v` on the line of `v`, the arrow is spare. If not, merge the table of `v` into the table of `u`.

## Writing The Solution

Read the input, call `spareHops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hops-the-metro-map-can-drop-run]]

The time complexity is O((n + m) · k) and the extra space is O(n · k + m).

Common mistake: taking the arrows of `u` in input order. The detour may start with an arrow that comes later.

**In a graph without cycles spare arrows never depend on each other, and a few chains make reachability a small table.**
