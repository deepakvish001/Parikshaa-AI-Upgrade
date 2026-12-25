## Problem

**For each operation, count the earlier ones with the same theatre and the same set of names.**

```text
Input                 Output
4                     0 1 0 2
T1 2 asha ravi        2
T1 2 ravi asha
T2 2 asha ravi
T1 3 ravi asha ravi
```

Rows 1 and 2 hold the same two names in T1, so row 2 has seen one. Row 3 is in T2 and starts fresh. Row 4 repeats a name but is the same team, so it has seen two.

## Understand The Problem

- A team is a set: no order and no repeats.
- The theatre is part of what makes two rows equal.

> **Note:** the key must be equal for equal teams and different otherwise.

## Coming Up With The Solution

### Example 1: a shuffled team

Take `T5 ali bo` and then `T5 bo ali bo`. Both become `("T5", frozenset({"ali", "bo"}))`. The first lookup finds nothing and stores 1. The second finds 1, reports it and stores 2.

**Why this example?** the second row differs in order and length and is still equal.

### Brute force

Compare every row with all rows before it, or keep the earlier teams in a list and count in it. With 20000 different teams that is 200 million comparisons.

### Optimal

A dictionary finds a key by its hash, so the key must never change. A list and a set can change and are refused. A `frozenset` cannot, and two frozensets with the same members are equal and have the same hash. Put it in a tuple with the theatre, read the count with `get`, then add one.

## Writing The Solution

Read the input, call `team_key`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: gluing the names into one string, where `an` with `ita` and `ani` with `ta` become the same text.

**When order must not matter in a key, use a `frozenset`.**
