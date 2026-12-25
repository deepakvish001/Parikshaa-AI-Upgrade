## Problem

**Find the generation whose heaviest and lightest pandas differ the most.**

```text
Input               Output
6                   2 50
50 40 90 60 65 70
1 1 2 2 3
```

Panda 1 is generation 1. Pandas 2 and 3 are generation 2 with weights 40 and 90. Pandas 4, 5 and 6 are generation 3. The gaps are 0, 50 and 10.

## Understand The Problem

- `parent[i]` is the one parent of panda `i`; panda 1 has none.
- A generation is the distance from panda 1, plus one.
- A generation with one panda has gap 0.

> **Note:** Parents have smaller numbers, so when you reach a panda its parent is already done. No queue is needed.

## Coming Up With The Solution

### Example 1: one short family

Take 4 pandas with weights 5, 2, 8, 6 and parents 1, 1, 2. Panda 1 is alone in generation 1. Pandas 2 and 3 form generation 2 with gap 6. Panda 4 is alone in generation 3. The answer is generation 2 with gap 6.

**Why this example?** It shows that only the two extreme weights of each generation matter, never the whole list.

### Brute force

Walk up from every panda to learn its generation, then for every generation read all pandas again. In one long line of 50000 pandas this is billions of steps.

### Optimal

Set `gen[i] = gen[parent[i]] + 1`. For that generation update the lightest and heaviest weight. At the end go through the generations from the first and keep the best one, changing it only when a gap is strictly larger.

## Writing The Solution

Read the input, call `widestGeneration`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:panda-generation-weight-gap-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting the lightest weight of a new generation at 0. Then the gap is wrong. Start it with the first weight you see.

**Group by depth and keep only what the answer needs for each group.**
