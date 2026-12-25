## Problem

**For each alarm, find the first minute at which crews `l` to `r` can all be in one cave.**

```text
Input         Output
6 4           3
1 1 2 2 3     4
1 0 2 2 1 0   2
2 4 6
1 5 4
2 4 6
2 1 3
```

In the second alarm crew 5 needs 4 minutes alone. Crew 4 comes to it by minute 2 + 2 = 4 and crew 6 by 0 + 4 = 4, so 4 is enough.

## Understand The Problem

- `a_i` is a delay before the walk, not a length of a tunnel.
- `l` and `r` are crew numbers; their caves can lie anywhere.
- The meeting place must be a cave.

> **Note:** The blocks are blocks of numbers, not parts of the tree, so walk order alone does not help.

## Coming Up With The Solution

### Example 1: two crews with one late

Crews A and B are 2 tunnels apart with delays 0 and 5. The pair A, B has length 0 + 2 + 5 = 7, half of it is 3.5. But B alone has 2 × 5 = 10, and half of it is 5. The answer is 5: A walks to B and waits.

**Why this example?** It shows why a crew has to be paired with itself.

### Brute force

Try each cave for each alarm and compute all arrivals. This is over a billion steps for a single large alarm.

### Optimal

Hang two dead-end tunnels of length `a_i` at cave `i`. In a tree, the best meeting point is the middle of the farthest pair of ends. Because the tunnels come in twos, a pair `(i, i)` of length `2·a_i` is allowed, and the middle is never inside a dead end. A real meeting is in a cave, so round half of the length up. The farthest pair of two sets together has its ends among the four ends of their own farthest pairs. So a segment tree over crew numbers joins blocks with four distances. With a table of minimums over the walk order, a distance costs O(1).

## Writing The Solution

Read the input, call `earliestMeeting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rescue-crews-with-delays-meet-run]]

The time complexity is 1.5 and the extra space is O(n · log n).

Common mistake: leaving out the pair `(i, i)`. Then a very late crew meets the others before it is ready.

**Turn a start delay into an extra edge, and old facts about distances in trees work again.**
