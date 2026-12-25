## Problem

**How do you keep one growing and shrinking list under each name, with names in alphabetical order?**

```text
Input      Output
5          12 3
1 red 12   blue:1 red:2
1 blue 7   done
1 red 3
2 red
4
```

Roll 12 joins red before roll 3, so red reads `12 3`. The board walks the names in order: blue with one student, then red with two.

## Understand The Problem

- Rolls are listed in the order of joining, never sorted.
- A house without students must not appear on the board, however it became empty.

> **Note:** asking about a house is only a look and creates nothing.

## Coming Up With The Solution

### Example 1: a house that disappears

Join `tiger` with roll 4, then roll 8. The map has `tiger` with the list 4, 8. One leave removes 8, the latest. A second leave removes 4; now the list is empty, so the entry `tiger` is erased. A question about `lion` uses `find`, sees nothing and returns an empty vector, so the board prints `none`.

**Why this example?** both traps appear: an emptied list and a name that was only asked about.

### Brute force

Store every join as a record in one long list. For each question, scan all records and pick those of the house. Removing means finding the last record with that name. It is right but each question reads everything, and the board needs even more work.

### Optimal

Use `map<string, vector<int>>`. Joining is `lists[house].push_back(roll)`, where `[]` creating a new list is exactly what we want. Reading uses `find`, because these functions are `const` and must not add keys. Leaving does `pop_back`, then erases the entry if the vector is empty. A `map` walks its keys in sorted order, so the board needs no sorting.

## Writing The Solution

Make one `Houses`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (log h + k)) and the extra space is O(n).

Common mistake: using `[]` to look up a house, which plants an empty one, or forgetting to erase a house after its last student leaves.

**A map of vectors groups items for you, but you must clean up empty groups yourself.**
