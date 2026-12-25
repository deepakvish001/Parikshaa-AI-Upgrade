## Problem

**Say whether mixing some jars, taking the larger level in each place, can give exactly the target levels.**

```text
Input   Output
4       YES
5 7 6
5 2 1
3 7 6
1 4 2
2 2 2
```

No jar is above the target (5, 7, 6). Jar 1 supplies the salt 5, and jar 2 supplies the chilli 7 and the sour 6, so mixing them gives the target.

## Understand The Problem

- A mix takes the larger level in each of the three places separately.
- Mixing can raise a level but never lower it.
- Using one jar alone is also allowed.

> **Note:** Using an extra jar that stays at or below the target never does harm.

## Coming Up With The Solution

### Example 1: a level that only a bad jar has

Target (6, 6, 6) with jars (6, 2, 1), (3, 6, 2), (2, 3, 6) and (7, 6, 6). The last jar has salt 7, so drop it. The other three give (6, 6, 6), so the answer is YES. If the third jar were missing, sour would reach only 2 and the answer would be NO.

**Why this example?** It shows both the jar that must be dropped and the need for more than two jars.

### Brute force

Mix every possible group of jars and compare. With 30000 jars the number of groups is 2 to the power 30000, far too many.

### Optimal

Once a level is above the target it cannot come down. So a jar that is above the target anywhere is useless. Every other jar is safe to add, because it can only move the mix towards the target. So mix all safe jars and compare the result with the target. One pass, `O(n)`.

## Writing The Solution

Read the input, call `canReach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-masala-jar-mixing-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking that each target level appears somewhere, without checking that the same jar is not too strong in another place.

**When an operation only goes up, throw out what goes too far and take everything else.**
