## Problem

**Open one station a day from `s` to `t` so that the open part and the closed part are connected every evening.**

```text
Input     Output
6 7 1 6   1 2 3 4 5 6
1 6
1 2
2 3
3 4
4 5
5 6
2 4
```

In the order 1 to 6, stations 2 to 5 each have a neighbour that opens earlier and one that opens later. So neither side ever breaks.

## Understand The Problem

- The order must hold every station, start with `s` and end with `t`.
- The two parts may use only their own stations for routes.
- Any right order is accepted, and `-1` only when there is none.

> **Note:** The rule for one station is enough: if each station has an earlier neighbour, the open part grows as one piece. Read backwards, the later neighbours do the same for the closed part.

## Coming Up With The Solution

### Example 1: two rings that share a station

Take the rings 1, 2, 3 and 3, 4, 5 with `s = 1`, `t = 5`. The order 1, 2, 3, 4, 5 works, although closing 3 alone would cut the metro. With `t = 2` nothing works: after station 3 opens, 2 and the pair 4, 5 lose each other.

**Why this example?** It shows that a choke station is no problem when it stands between `s` and `t`.

### Brute force

Search over all sets of open stations. With 30 stations there are already about a billion sets.

### Optimal

Imagine an extra track from `s` to `t`. A right order exists exactly when no station then cuts the metro. Walk depth-first from `s`, first to `t`, and keep a list that starts as `s, t`. The part of the walk below a new station `v` touches an earliest station `x` above its parent `p`. If `x` stands before `p` in the list, put `v` directly before `p`; if after, directly after `p`. A mark on each station tells which case holds. At the end check the rule for every station; if it fails, print `-1`.

## Writing The Solution

Read the input, call `openingOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:opening-order-of-metro-station-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: opening in breadth-first order. The open side is fine, but a closed corner can lose its last contact.

**Each middle station needs one earlier and one later neighbour, and a depth-first walk finds such an order in linear time.**
