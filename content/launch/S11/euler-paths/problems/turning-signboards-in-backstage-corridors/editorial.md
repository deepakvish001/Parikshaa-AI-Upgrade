## Problem

**Report which corridor the runner takes in each asked move, even for huge move numbers.**

```text
Input   Output
3 4 2   1 2
1 2
2 1
2 3
3 2
3 2
```

From door 1 the runner takes 1, then 2 back to door 1, then 1 again, then 3 and 4. So move 3 is corridor 1.

## Understand The Problem

- A state is the runner's door together with every board.
- A board turns through the outgoing corridors of its door in increasing number.
- In and out counts are equal at every door, and all doors are reachable.

> **Note:** Move numbers reach `10^18`, so read them as 64-bit values.

## Coming Up With The Solution

### Example 1: two loops at one door and a side room

Door 1 has a loop (corridor 1) and corridor 2 to door 2, and corridor 3 returns. The moves are 1, 2, 3, then 1, 2, 3 again. The first three moves are all different, so they repeat at once.

**Why this example?** Here there is no lead in. In the first sample there is one, so both cases must work.

### Brute force

Store every state until one returns. A state holds a thousand boards and there may be millions of them, which is far too much memory.

### Optimal

Suppose `m` moves in a row use `m` different corridors. Every door was left as often as it has exits, so every board made a full turn. All corridors used once is also a closed walk, so the runner is where the stretch began. The state is the same, and the moves repeat every `m` steps. Keep the last time each corridor was used to know where the current all-different stretch starts. Stop when its length is `m`; this happens within about `n · m` moves. Answer a large `t` with a remainder counted from the start of the stretch.

## Writing The Solution

Read the input, call `signboardWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-signboards-in-backstag-run]]

The time complexity is O(n · m + q) and the extra space is O(m + n · m).

Common mistake: thinking that the walk repeats from move 1, or as soon as the runner is back at door 1.

**A turning-board walk on a balanced graph ends up going round one Euler circuit.**
