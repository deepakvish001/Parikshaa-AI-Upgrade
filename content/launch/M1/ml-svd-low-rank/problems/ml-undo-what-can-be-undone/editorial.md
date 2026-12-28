## Problem

**For every song find the shortest faders that come closest to its wish when weak layers are left out.**

```text
Input     Output
1         2.000000 2.000000
2 2 2     3.000000 0.000000
4 0       2 1
0 1
0.1 0.5
8 8
3 3
```

Song 1 may use both layers and gets 2 and 3. Song 2 has the cut 0.5, so the layer of strength 1 is below 2 and its fader stays at 0.

## Understand The Problem

- A cut is a share of the largest strength, not a strength.
- Different songs may keep different numbers of layers of the same table.
- Leaving a layer out makes the miss larger and the faders shorter.

> **Note:** The part of a wish at right angles to all kept u's can not be reached by any fader. It is left over, and that is not an error.

## Coming Up With The Solution

### Example 1: two faders that do the same

The table is one row, 1 and 1, and the wish is 6. Any two faders with sum 6 are right: (6, 0) has length 6, and (3, 3) has length 4.24. The layer has the strength 1.41, u = 1 and v = (0.71, 0.71). The wish along u is 6, divided by 1.41 it is 4.24, and along v that gives (3, 3).

**Why this example?** It has many right answers, and the layer picks the shortest without a search.

### Brute force

Build a new undo table for every song. With 1000 songs the same table is split 1000 times.

### Optimal

The layers do not depend on the song, so split the table once. One product gives the part of every wish along every u. Divide row l by its strength. Then a table of true and false, one row per layer and one column per song, sets the weak ones to 0. One more product with the v's gives all faders.

## Writing The Solution

Read the input, call `set_faders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · min(m, n) + (m + n) · min(m, n) · songs) and the extra space is O((m + n) · songs).

Common mistake: Dividing by a strength that is zero up to rounding. It looks like a layer and sends the faders to 10^15.

**Undo what the table did strongly, and leave alone what it hardly did.**
