## Problem

**Press the fewest row and column switches so that all noted lamps have their wanted state.**

```text
Input   Output
2 3 4   1
1 1 1
1 2 1
2 1 0
2 2 0
```

Notes 1 and 2 ask row 1 to differ from columns 1 and 2. Notes 3 and 4 ask row 2 to equal them. One press, on row 1, does it.

## Understand The Problem

- A lamp is on when exactly one of its row and column switches is pressed.
- Switches with no note are never worth pressing.
- Contradicting notes give `-1`.

> **Note:** The wall can be 100000 by 100000, so only the noted lamps may be touched.

## Coming Up With The Solution

### Example 1: three notes

Take notes (1,1) on, (2,1) on and (2,2) off. Rows 1 and 2 both differ from column 1, and row 2 equals column 2. So rows 1, 2 and column 2 form one side and column 1 the other. Pressing column 1 alone is enough: the answer is 1.

**Why this example?** It shows how one group splits into two sides and why we press the smaller one.

### Brute force

Try every set of switches and check every note. With 200000 switches this is impossible.

### Optimal

Make one node for each switch. A note is an edge that says the two ends differ (on) or match (off). Join them in a DSU that stores each node's parity to its leader, and report `-1` when an edge inside one group disagrees. In a group all parities are fixed relative to the leader, so only two choices exist: press the nodes of parity 1, or those of parity 0. Each group is independent, so add the smaller count of each.

## Writing The Solution

Read the input, call `fewestSwitches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-lamp-wall-fewest-switches-run]]

The time complexity is O((r + c + k) log(r + c)) and the extra space is O(r + c).

Common mistake: making one global choice for all groups.

**A connected group of parity conditions has exactly two solutions.**
