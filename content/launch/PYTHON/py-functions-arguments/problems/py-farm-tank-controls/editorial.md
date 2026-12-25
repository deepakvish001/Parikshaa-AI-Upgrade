## Problem

**How can three functions share one private water level, separately for each tank?**

```text
Input      Output
4          tank 1 4
new 10 4   3 10
pour 1 9   3 7
draw 1 3   7
read 1
```

The tank has `4` of `10`. Pouring `9` fills it and spills `3`. Drawing `3` takes it to `7`, which `read` reports.

## Understand The Problem

- The second number on a `pour` or `draw` line is read right after the action.
- A copy starts equal and then lives its own life.

> **Note:** the factory must return the functions, not their results.

## Coming Up With The Solution

### Example 1: two small tanks

Make tank A with `capacity` `5` and level `1`, and tank B with `5` and `5`. `pour(2)` on A sets A's level to `3` and spills nothing. `draw(4)` on B leaves `1`. A still reads `3`, because B's functions look at B's own `level`.

**Why this example?** equal capacities, different levels: nothing is shared.

### Brute force

Store every level in one list in the main program and pass an index around. It is correct, but anyone holding the list can change any tank.

### Optimal

Inside `make_tank`, the parameters `capacity` and `level` are local names. Define `pour`, `draw` and `read` inside. They refer to these names, so Python keeps them alive after `make_tank` returns. `pour` and `draw` assign to `level`, so they declare `nonlocal level`. Spilled water is `max(0, level + x - capacity)`, and taken water is `min(x, level)`.

## Writing The Solution

Read the input, call `make_tank`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: keeping the level in a global or in a mutable default argument. Then tanks share water.

**One factory call, one private set of names.**
