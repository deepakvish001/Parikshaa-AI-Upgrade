## Problem

**Decide who wins the plate game and how many plates stay.**

```text
Input     Output
abbcdde   Kabir 3
```

In `abbcdde` the two removable pairs are `bb` and `dd`. Both get removed whatever Tara picks, so there are exactly two moves and Kabir wins.

## Understand The Problem

- A move always removes two equal plates that are next to each other at that moment.
- Removing a pair can bring two new equal plates together.
- The number of plates left is the length minus twice the number of moves.

> **Note:** The game looks like it needs search, but no choice in it ever matters.

## Coming Up With The Solution

### Example 1: a nested row

Take `cabbacd`. Read `c`, `a`, `b`. The next `b` cancels `b`, then `a` cancels `a`, then `c` cancels `c`. Only `d` stays, after three moves, so Tara wins.

**Why this example?** Each removal here creates the next pair, so a single pass without a stack would miss two moves.

### Brute force

Search every order of moves and mark winning rows. The number of rows grows exponentially, so it only works for about a dozen plates.

### Optimal

Think of each letter as a switch that undoes itself: two equal neighbours cancel. However you cancel, the fully reduced row is always the same. So every game has the same length, `(n - left) / 2`. Build the reduced row with a stack: if the new letter equals the top, pop and count one move, else push. Tara wins exactly when the count is odd.

## Writing The Solution

Read the input, call `plateGame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:plate-pairs-on-the-light-table-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: pairing only the neighbours of the original row and forgetting the pairs that a gap creates.

**When every order of moves ends the same way, a game is only a parity question.**
