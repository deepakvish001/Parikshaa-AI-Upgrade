## Problem

**Count the ways to take one margin from each of four rounds so that they add up to 0.**

```text
Input   Output
2       4
1 4
2 7
-3 -8
0 -3
```

The sums of rounds 1 and 2 are 3, 8, 6 and 11. The sums of rounds 3 and 4 are -3, -6, -8 and -11. Each of them finds one opposite sum, which gives 4 picks.

## Understand The Problem

- A pick is four positions, one in each list.
- Equal margins in different matches make different picks.
- The count can be as large as 10^12.

> **Note:** Do not remove duplicates from any list. Each copy is its own match.

## Coming Up With The Solution

### Example 1: repeated sums on both sides

Take a = [1, 2], b = [1, 0], c = [-2, 0] and d = [0, 0]. The sums a+b are 2, 1, 3, 2, so 2 occurs twice. The sums c+d are -2, -2, 0, 0. Each -2 finds 2 pairs, and 0 finds none. The count is 4.

**Why this example?** Both halves repeat a sum, so the answer is a product of two counts, not 1.

### Brute force

Four nested loops try every pick. With 1000 matches a round this is 10^12 picks. Even three loops with a lookup need 10^9 steps.

### Optimal

Rewrite the rule as `a + b = -(c + d)`. The left side has only a million values: count each in a hash map. Then walk over the million pairs of the right side and add the count of the number needed. Both halves cost n², so the whole work is about two million steps.

## Writing The Solution

Read the input, call `countChoices`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-four-match-margins-zer-run]]

The time complexity is O(n²) on average with a hash map, O(n² log n) with sorting and the extra space is O(n²).

Common mistake: storing only whether a sum exists. Then two different pairs with the same sum count once.

**When four choices make one equation, meet in the middle: two on each side.**
