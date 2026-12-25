## Problem

**Find the house that is best by gold, then silver, then bronze, then input order.**

```text
Input          Output
5              green
red 2 9 9
blue 3 1 4
green 3 2 0
yellow 3 2 0
white 1 8 8
```

Red has only 2 gold. Blue, green and yellow have 3. Green and yellow have 2 silver against blue's 1, and they are fully equal, so green, the earlier one, wins.

## Understand The Problem

- Each house is one record with a name and three counts.
- A later field is used only when all earlier ones are equal.
- A full tie goes to the house listed first.

> **Note:** The total number of medals plays no part.

## Coming Up With The Solution

### Example 1: three houses

Take ant 1 0 0, bee 1 2 0 and cat 0 9 9. Ant is the first best. Bee has equal gold and more silver, so it replaces ant. Cat has less gold, so bee stays and wins.

**Why this example?** Cat has the most medals but loses, and silver decides between the other two.

### Brute force

For each house, compare it with all others and check that none beats it. For 1000 houses this is a million comparisons, more work than needed.

### Optimal

Write `better(a, b)`: if gold differs, return which is larger; else the same for silver; else compare bronze. Keep the index of the best house and change it only when the new house is better.

## Writing The Solution

Read the input, call `winningHouse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sports-day-house-medal-winner-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `>=` in the last comparison, which gives a full tie to the later house.

**Compare records field by field, and replace only when strictly better.**
