## Problem

**How must `Spell` be written so that its three values are filled, and announced, in the order balls, runs, economy?**

```text
Input    Output
2        balls 24
25 4 0   runs 25
7 0 5    economy 625
         balls 5
         runs 7
         economy 840
         1 625
```

The first spell has 24 balls and 25 runs, giving 625. The second has 5 balls and 7 runs, giving 840. The smaller is spell 1.

## Understand The Problem

- The announcements appear while the objects are built, before the final line.
- A spell without balls is never the best.

> **Note:** the initialiser list does not choose the order; the declarations do.

## Coming Up With The Solution

### Example 1: a short spell

A spell of 9 runs, 1 over and 2 extra balls: first `balls_` is filled with 8, then `runs_` with 9, then `economy_` with `9 * 600 / 8 = 675`. The third step reads the first two, which already hold their values.

**Why this example?** if `economy_` were declared first, it would be filled before the values it reads exist.

### Brute force

Work the values out in local variables in the constructor body, announce them there and copy them into members. It works, but every value is handled twice.

### Optimal

Declare `balls_`, `runs_`, `economy_` in this order and write each `note` call in that member's initialiser. C++ runs them in declaration order, so the announcements come out right and `economy_` can safely use the other two. Write the list in the same order, so that readers are not misled.

## Writing The Solution

Make one `Spell`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: declaring the members in the order of the constructor's parameters, which announces runs first.

**Declare members in the order they depend on each other.**
