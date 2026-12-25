## Problem

**Find the fewest tests that always name the sick elephant with K kits.**

```text
Input   Output
4 3 1   3
1100
1000
0010
```

With one kit every positive result must end the search, so the vet peels off one elephant at a time and needs 3 tests.

## Understand The Problem

- A tray is a set of elephants, stored as a bit mask.
- A positive result costs a kit; a negative one costs nothing but a test.
- The answer is the depth of the best plan in its worst case.

> **Note:** With one elephant nothing has to be tested.

## Coming Up With The Solution

### Example 1: four elephants, two kits

Trays {1, 2}, {1} and {3}. First test {1, 2}. If positive, one kit is left and {1} separates 1 from 2. If negative, {3} separates 3 from 4. So 2 tests.

**Why this example?** It shows how the plan changes with the number of kits.

### Brute force

Try every tray and recurse on both results. The same set of suspects is solved again and again, far too often.

### Optimal

Only the set of suspects and the number of kits matter. For k = 1 to K and sets in growing order, try each tray that splits S into A and B, and take 1 + max(best[k-1][A], best[k][B]). Both sets are smaller than S, so they are ready. With 0 kits only single suspects are solved.

## Writing The Solution

Read the input, call `fewestTests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sick-elephant-few-test-kits-run]]

The time complexity is O(K · m · 2^n) and the extra space is O(2^n).

Common mistake: Picking the most even split. An even tray can leave a large group on the positive side with too few kits.

**When answers have different costs, the two sides of a split are two different states.**
