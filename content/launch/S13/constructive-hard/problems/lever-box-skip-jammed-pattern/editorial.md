## Problem

**Walk through every pattern except `f` once, one lever at a time, from `a` to `b`.**

```text
Input     Output
3 0 5 2   0 4 6 7 3 1 5
```

Patterns 0 and 5 have an even number of raised levers, and 2 has an odd one, so a walk can exist. The even numbers 0, 4, 6 come first, then lever 1 is flipped, and 7, 3, 1, 5 follow.

## Understand The Problem

- Two neighbours in the walk differ in one lever, so their parities differ.
- Without `f`, its parity has one pattern less than the other parity.

> **Note:** The walk has an odd number of patterns, so it starts and ends in the larger parity class. If `a` or `b` has the parity of `f`, the answer is `-1`.

## Coming Up With The Solution

### Example 1: two levers

Take `a` = 1, `b` = 2 and `f` = 0. The only other pattern is 3. The walk 1, 3, 2 works: lever 2 goes up, then lever 1 goes down.

**Why this example?** This is the base case that every larger box comes down to.

### Brute force

Backtracking over the flips works for 4 levers, but the number of half walks grows beyond any limit for 6 or more.

### Optimal

Pick a lever where `a` and `b` differ; it splits the patterns in two halves. The half with `f` is a smaller copy of our problem. The other half is complete, and a full walk exists between any two ends of different parity, by the same split. Say `a` is in the half with `f`: walk to some `c` of the parity of `a`, flip the lever, and walk the full half to `b`. Say `f` is with `b`: walk the full half to a neighbour `c` of `a`, whose crossing is not `b`. With two free levers there is always such a `c`.

## Writing The Solution

Read the input, call `leverWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lever-box-skip-jammed-pattern-run]]

The time complexity is O(2^n) and the extra space is O(2^n).

Common mistake: not checking that the crossing avoids `b`. Then the second half would have to start and end at the same pattern.

**Parity tells when, and one good crossing lever tells how.**
