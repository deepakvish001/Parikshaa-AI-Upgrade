## Problem

**Count the colonies with enough grain, and their nests.**

```text
Input          Output
6 3 5          2 4
9 2 4 3 3 10
1 2
2 3
4 5
```

The first colony has 9 + 2 + 4 = 15 grains for 3 nests, exactly enough. The second has 6 for 2 nests, too little. Nest 6 alone is enough.

## Understand The Problem

- A colony is a connected group of nests.
- Grain is shared, so only the total of the colony matters.
- A colony with exactly need times its size survives.

> **Note:** With 60000 nests and 10^9 grains each, a total reaches 6 × 10^13.

## Coming Up With The Solution

### Example 1: a chain that shares

Take need = 4, grains 1, 8, 3 and a chain 1-2-3. The colony has 12 grains for 3 nests, so it survives, though nests 1 and 3 are poor.

**Why this example?** It shows that one rich nest can save its neighbours, and that the check is on the whole colony.

### Brute force

Give each nest a label and copy the smaller label across every trail until nothing changes. This is far too slow for long chains.

### Optimal

Loop over the nests. From each new one, explore its colony with a stack and add the grain and the number of nests. When the stack is empty, compare grain with need times nests, and update the two answers.

## Writing The Solution

Read the input, call `winterSurvivors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:colonies-that-survive-winter-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: checking while the colony is only half explored, or using a 32-bit total.

**One search per group, with a running total, answers any question about the group.**
