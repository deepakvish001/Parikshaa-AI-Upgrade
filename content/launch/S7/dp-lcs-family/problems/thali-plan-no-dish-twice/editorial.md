## Problem

**Find the best scoring shared dish plan in which no dish comes twice in a row.**

```text
Input                                                 Output
5 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1   7
aab
abab
```

The lists are aab and abab, a scores 5 and b scores 2. The plan aab would score 12, but its two a's are neighbours. So the best allowed plan is ab with 7.

## Understand The Problem

- The plan keeps the order of both lists but may skip dishes.
- Only neighbouring dishes of the plan must differ.
- We add scores, so a short plan can beat a long one.

> **Note:** Removing repeats from a normal best shared list does not work, because a different list may score more.

## Coming Up With The Solution

### Example 1: two records save the day

Suppose dal scores 9. The best plan so far scores 12 and ends in dal. Another scores 10 and ends in rice. A new dal appears in both lists. The first plan cannot take it. The second can, and reaches 19. With only the first plan at hand, this place would have had nothing to extend.

**Why this example?** It shows how the second record answers a dish that the best plan cannot take.

### Brute force

Try each subset of the first list and check it. A thousand dishes give far too many subsets.

### Optimal

When letter `x` of `a` matches a place of `b`, the new plan is the score of `x` plus the best earlier plan that does not end in `x`. Store two records: best score with its letter, and best score with a different letter. One of them always fits. Keep these records for every column of `b`. While moving along a row, merge the columns already passed, using only values from earlier rows.

## Writing The Solution

Read the input, call `variedPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thali-plan-no-dish-twice-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: using the new value of a column inside the same row, which lets one dish of `a` be used twice.

**When a rule depends on the last letter, keep the best two with different letters.**
