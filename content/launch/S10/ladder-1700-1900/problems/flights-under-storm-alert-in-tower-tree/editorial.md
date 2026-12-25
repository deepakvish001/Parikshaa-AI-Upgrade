## Problem

**After each event, report the total flights of the towers covered by at least one alert.**

```text
Input            Output
5 5              110
1 1 2 2          110
10 20 30 40 50   40
1 2              7
1 4              117
1 2
2 4 7
1 1
```

The alert at 2 covers 2, 4 and 5 for a total of 110, and a second alert at 4 changes nothing.

## Understand The Problem

- An alert covers a whole subtree.
- Covered twice is still counted once.
- Loads change while alerts are on.

> **Note:** A tower's bosses always have smaller numbers, so sizes and positions can be found with two simple loops.

## Coming Up With The Solution

### Example 1: two nested alerts

Towers 1, 2, 3 in a chain with 2, 3 and 4 flights. Alert at 3 gives 4. Alert at 2 gives 7. Switching 3 off still gives 7, since 2 covers it. Switching 2 off gives 0.

**Why this example?** It shows that switching off must not erase what another alert covers.

### Brute force

Look at every tower after every event. With 30000 towers and 30000 events that is 900000000 steps.

### Optimal

Number the towers so that each subtree is a block. Keep a segment tree over these positions. Each node stores how many alerts cover its whole range, the total of its flights and the covered total. If the count is positive the covered total is the total, otherwise it is the sum of the two children. An alert adds or removes 1 on a few nodes, and a load change updates one path. The answer is at the root.

## Writing The Solution

Read the input, call `alertedFlights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flights-under-storm-alert-in-t-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: keeping only a yes or no mark, which forgets how many alerts cover a part.

**Counting how many ranges cover a node makes switching off safe.**
