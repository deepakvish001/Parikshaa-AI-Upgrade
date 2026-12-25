## Problem

**Choose an end for every rope so that each pole gets an odd or even number of ribbons as wished.**

```text
Input     Output
4 4       YES
1 1 0 0   2 3 3 1
1 2
2 3
3 4
4 1
```

In the ring of 4 ropes, two poles want odd and two want even; the printed choice gives 1, 1, 2 and 0 ribbons.

## Understand The Problem

- Each rope gives exactly one ribbon.
- `need[i]` speaks only about odd or even.
- Poles not joined by any chain of ropes cannot help each other.

> **Note:** In one connected group, the ribbon counts add up to the number of its ropes, so the wished odd poles must have that parity.

## Coming Up With The Solution

### Example 1: a chain of three poles

Chain 1–2–3 with wishes odd, even, odd. Pole 3 is a leaf and wants odd, so it takes the ribbon of rope 2–3. Pole 2 now has none and wants even, so the ribbon of rope 1–2 goes to pole 1. Pole 1 is odd, as wished.

**Why this example?** The leaf is forced, and after removing it the next pole is forced too.

### Brute force

Try all 2^m choices. It is only possible for a handful of ropes.

### Optimal

Take a spanning forest by breadth-first search. Give every other rope any end. Then visit poles from the last found to the first. Each non-root pole has one undecided rope, to its parent: give it to the pole itself if its parity is still wrong, else to the parent. Only the root cannot choose. If it is wrong, the group's parity was wrong and no choice works.

## Writing The Solution

Read the input, call `tieRibbons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-ropes-ribbon-odd-even-pol-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: checking only the total over all poles. Two groups can be wrong while the total looks right.

**A spanning tree has exactly enough free edges to fix every parity but one.**
