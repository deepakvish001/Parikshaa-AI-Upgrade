## Problem

**Over all readings of a smudged map, count those with a walk from the top left to the bottom left square and add up the shortest lengths.**

```text
Input   Output
3 4     18 40
.??#
??#.
.?..
```

If the square below the hut is open, the walk has 2 steps, in 16 maps. If it is closed, the walk goes round through column 2 with 4 steps, in 2 maps. So 18 maps and 32 + 8 = 40.

## Understand The Problem

- Hut and shed are both in the first column.
- A smudged square is open in one map and closed in another; both are counted.
- The sum counts each good map once, with its own shortest length.

> **Note:** The number of maps can be 2^100, but the DP never looks at one map alone.

## Coming Up With The Solution

### Example 1: a wall with one opening

Take 3 rows and 3 columns, open rows 1 and 3, and row 2 open only at the end. The last column gives distance 2 between rows 1 and 3. One column to the left the middle is closed, so the walk takes a step out, 2 steps and a step back: 4. In the first column it is 6.

**Why this example?** The number 6 comes from the right part, not from the squares of the column itself.

### Brute force

With q smudged squares there are 2^q maps, each with its own search. That works up to about 20 smudges, and here there may be 100.

### Optimal

Read the columns from right to left. The rest of the map can use the read part only by entering at one border square and leaving at another. So the table of walking distances between border squares inside the read part is all it needs. For a new column with chosen open squares, an old distance grows by 2, open neighbours have distance 1, and then we shorten each pair over middle squares. Many maps give one table: at the limits only about 2200 tables exist. Count the maps for each table and remember every step between tables. At the end the entry from the top row to the bottom row is the length.

## Writing The Solution

Read the input, call `smudgedMaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smudged-map-of-tea-terraces-run]]

The time complexity is O(n · S · 2^m + S · 2^m · m^3), S is the number of different tables (about 2200 at the limits) and the extra space is O(S · 2^m).

Common mistake: keeping only distances from the hut, or only who is joined. A walk may go right again after it came back.

**The state is what the outside can ask: here, the distance between any two doors.**
