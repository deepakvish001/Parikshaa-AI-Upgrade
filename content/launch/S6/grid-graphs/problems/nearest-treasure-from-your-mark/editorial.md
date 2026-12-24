## Problem

**Find the treasure reached in the fewest steps, breaking ties by row and then column.**

```text
Input   Output
2 4     2 4 2
T#@.
...T
```

From `@` you can step right and then down to the treasure in row 2, column 4. The treasure in row 1, column 1 needs a walk around the rock.

## Understand The Problem

- Rocks block the way, treasures do not.
- Steps are counted along the walk, not in a straight line.
- Ties go to the smaller row, then the smaller column.

> **Note:** Every step costs the same, which is what makes a plain queue enough.

## Coming Up With The Solution

### Example 1: two treasures at the same distance

Take the rows `.T.`, `@..` and `.T.`. The treasure in row 1 needs 2 steps and so does the one in row 3. The tie goes to the smaller row, so the answer is row 1, column 2, with 2 steps.

**Why this example?** The search may meet the lower treasure first, so the order of the queue must not decide the answer.

### Brute force

Keep improving each square from its neighbours until no value changes. A winding way needs as many rounds as it is long, far too slow for 100000 squares.

### Optimal

Run a breadth first search from `@`. The queue visits squares in order of distance, so each square gets its smallest number of steps the first time. When the search ends, walk over the squares row by row. Keep a treasure as best only if its distance is strictly smaller than the best one. Because earlier rows and columns come first, ties solve themselves.

## Writing The Solution

Read the input, call `nearestTreasure`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-treasure-from-your-mar-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: stopping at the first treasure the search meets, which ignores the tie rule.

**Let the search find distances and let a separate scan choose the winner.**
