## Problem

**Which classes let the program swap the scoring rule without changing the code that prints the score?**

```text
Input          Output
4              15 5
team 3 5 2 8   13 5
use drop
team 3 5 2 8
use top
```

The first team is scored with `SumAll`, giving `5 + 2 + 8 = 15`. After `use drop` the same points give `13`, because `2` is left out. The first point is still `5`.

## Understand The Problem

- The program holds one object of type `ScoreRule` and only calls `score`.
- Only one lowest point is dropped, even if several are equal.
- Points may all be negative.

> **Note:** the printed first point shows whether a rule changed the array.

## Coming Up With The Solution

### Example 1: a tie at the bottom

Take the points `6 1 1`. `SumAll` gives `8`. `DropLowest` subtracts one `1` and gives `7`. `TopTwice` adds the highest, `6`, once more and gives `14`. In all three the first point stays `6`, because each rule only reads the array.

**Why this example?** the two equal lowest points show that only one of them leaves the sum.

### Brute force

Copy the points, sort the copy and add the places that count. It is right, but sorting does more work than needed.

### Optimal

This is the strategy idea: every rule is a class with the same method, so the caller never asks which rule it has. It calls `rule.score(points)` and Java runs the version of the object held now. Each rule walks once over the array, keeping the sum and, when needed, the lowest or highest value, both started from `points[0]`.

## Writing The Solution

Make one `ScoreRule`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total k) and the extra space is O(1).

Common mistake: sorting the array that was passed in; the score is right, but the caller's data is now in another order.

**When behaviour must be switchable, pass it around as an object behind an interface.**
