## Problem

**Choose how often to turn each knob so that every lamp ends at level 0, as cheaply as possible.**

```text
Input   Output
2       6
1 1
5 3
1 2
```

With two villages every turn hits both lamps. Both start at 1, so two turns in total are needed, and the cheaper knob does them.

## Understand The Problem

- A knob changes its own lamp and the neighbours' lamps.
- The order of turns does not matter, and three turns equal none.
- Some starting levels can never be cleared.

> **Note:** For the lamp of village `v`, its level plus the turns of `v`, its parent and its children must be a multiple of 3.

## Coming Up With The Solution

### Example 1: a line of three

Take a line with levels 2, 2, 2 and costs 100, 1, 100. One turn of the middle knob raises all three lamps to 0, so the cost is 1. Using the end knobs would cost 100 each.

**Why this example?** It shows that one village can fix many lamps, so lamps cannot be handled one by one.

### Brute force

Try 0, 1 or 2 turns for every knob. That is `3^n` cases, impossible for 30000 villages.

### Optimal

Root at village 1. The lamp of `v` involves only `v`, its parent and its children. So fix the turns of `v` and of its parent. Then the children must add exactly one remainder modulo 3. Each child has a best cost for each of its own turn numbers, given the turns of `v`. Merge the children one by one into an array of three entries: the cheapest way to reach each remainder. The equation of `v` then picks the needed entry. The root has no parent, so its parent turns are 0.

## Writing The Solution

Read the input, call `cheapestNight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-level-lamps-cheapest-nig-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting each child take its own cheapest turn number. The children must be chosen together, because only their sum matters to the parent.

**When a constraint joins a vertex with all its neighbours, put the parent's choice into the state and knapsack over the children.**
