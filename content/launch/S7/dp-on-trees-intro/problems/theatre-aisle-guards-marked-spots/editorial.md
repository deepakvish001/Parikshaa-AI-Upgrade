## Problem

**Place guards with the least total cost so that every needed spot is watched.**

```text
Input          Output
6              6
10 3 3 2 2 9
1 0 0 1 1 1
1 1 2 2 3
```

Guards at spots 2 and 3 cost 3 each. Spot 2 watches spots 1, 4 and 5, and spot 3 watches spot 6, so all needed spots are covered for 6.

## Understand The Problem

- A guard watches its own spot and its direct neighbours only.
- Spots with `need` 0 may stay unwatched, but a guard may still stand there.
- Each spot has its own price.

> **Note:** Since prices differ, putting a guard as high as possible is not always right.

## Coming Up With The Solution

### Example 1: a line of three spots

Take a line 1, 2, 3 with prices 2, 9, 2, and only spots 1 and 3 needed. A guard at spot 2 watches both for 9. Guards at spots 1 and 3 cost 4. So the answer is 4.

**Why this example?** One guard is fewer, but two are cheaper.

### Brute force

Try all sets of guard spots. This doubles with every spot.

### Optimal

For each spot keep three costs: here (a guard on it), below (no guard, watched by a child) and none (no guard on it or its children). A guard parent accepts any state of a child. Without a guard on the parent, a child must have its own guard, be watched from below, or not need watching. For below, at least one child must have a guard: either an earlier one already did, or this child does. Merge children from spot n to spot 2. At spot 1, none is allowed only if need is 0.

## Writing The Solution

Read the input, call `guardCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:theatre-aisle-guards-marked-sp-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: treating every spot as needed, which pays for guards nobody asked for.

**When a node can be served by its parent, keep a state that waits for the parent.**
