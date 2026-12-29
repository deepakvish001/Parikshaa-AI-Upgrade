## Problem

**Let one change to a kind reach all tiles that use it.**

```text
Input                Output
9                    new
define mud m 3       new
define road r 1      yes
map north 2 3 mud    mrm
set north 1 2 road   16
row north 1          5
total north          5
tax mud 2            1
cost north 2 3
cost north 1 2
```

Five tiles point to mud and one to road, so the total is 16. The tax changes the mud object, and the tile in row 2 answers 5 without being touched.

## Understand The Problem

- A name stands for one object for the whole run. `define` on a known name changes what is inside.
- `set` is about one tile: it changes the reference in that place.
- `derive` is the only copy, and it is taken at that moment.

> **Note:** Here the shared object may change, because a change for all is exactly what is wanted.

## Coming Up With The Solution

### Example 1: two maps after the first rain

Sand costs 2 and covers a map of 1 by 3 and a map of 2 by 2. The totals are 6 and 8. Rain defines sand again with cost 4. No tile is visited, and the totals are 12 and 16.

**Why this example?** Two maps show that nobody has to know who uses the kind.

### Brute force

Copy symbol and cost into each tile. A change must then find every map and every tile, and a change that the program makes on the kind object is missed.

### Optimal

`Kinds` owns the objects and never replaces one. `TerrainMap` holds a grid of references and asks the kinds for symbol and cost when it is asked itself. It keeps no total, because it could not know when that total grows old.

```text
 TerrainMap (many) -----------> Kinds
 set, row, cost, total          define, derive, get
   |                              |
   | rows x cols tiles,           | one object for each name,
   | each a reference             | changed but never replaced
   v                              v
   +------------------------> TileKind
                              symbol(), cost()
                              change(symbol, cost)
```

## Writing The Solution

Make one `TerrainMap`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a change, O(rows · cols) for a total and the extra space is O(m) references and O(k) kinds.

Common mistake: Writing `kinds[name] = new TileKind(...)` in `define`. New tiles look right, but all tiles laid before still point to the old object.

**Change a shared object when all should see it, and swap the reference when only one should.**
