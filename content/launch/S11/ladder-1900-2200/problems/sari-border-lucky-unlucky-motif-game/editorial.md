## Problem

**Say which weaver can force a win on the growing border, and after how many knots the game ends.**

```text
Input   Output
2 3     FIRST 3
U aa
U bb
L aba
```

Writing `a` first leaves the opponent only `b`, and then `aba` is one knot away. That is 3 knots in all.

## Understand The Problem

- `k` limits the colours that can be knotted.
- Each motif has a kind: `L` rewards the weaver who finishes it, `U` punishes.
- `DRAW` means the game can go on for ever.

> **Note:** The border may grow without end, so it cannot be the state. Only its longest ending that starts some motif matters.

## Coming Up With The Solution

### Example 1: a trap with one colour

With one colour and the unlucky motif `aaa`, the knots are forced. The first ties `a`, the second ties `a`, and the first must tie the third `a` and loses. So the second wins after 3 knots.

**Why this example?** It shows that the losing weaver has no way out, and that the length is part of the answer.

### Brute force

Keep every start of a motif as a position and find, for 1 knot, 2 knots and so on, who can force a win. Each round scans all positions, and a game can last about 100000 knots, so this is far too slow.

### Optimal

Build an Aho-Corasick automaton, and pass both marks along suffix links. A move into an unlucky state loses, into a lucky state wins. Then work backwards with a queue. A state with a lucky move is won in 1. A state with only unlucky moves is lost in 1. When a lost state is popped, every state leading to it is won. When a won state is popped, lower the count of open moves of its parents, and at zero they are lost. The queue pops lengths in order, so the winner gets the shortest game and the loser the longest.

## Writing The Solution

Read the input, call `borderGame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sari-border-lucky-unlucky-moti-run]]

The time complexity is O(total length · k) and the extra space is O(total length · k).

Common mistake: running a plain memo search on a graph with cycles, which gives draws the wrong value.

**Games on a graph with cycles are solved from the end backwards, and what stays open is a draw.**
