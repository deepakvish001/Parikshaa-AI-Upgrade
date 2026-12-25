## Problem

**Add 2/(k(k+2)) for k from a to b and write the total as a reduced fraction.**

```text
Input   Output
4       11 12
1 2     21 20
1 3     23 60
2 3     59 420
4 5
```

House 1 gets 2/3 kg and house 2 gets 2/8 = 1/4 kg. Together that is 11/12 kg.

## Understand The Problem

- Both house `a` and house `b` are included.
- The answer must be exact, so no decimals.
- The top and bottom share no factor other than 1.

> **Note:** With a, b up to 5000, the denominator stays below 10^15.

## Coming Up With The Solution

### Example 1: three houses in a row

Take houses 3, 4 and 5. They give 1/3 - 1/5, then 1/4 - 1/6, then 1/5 - 1/7. The 1/5 cancels. What remains is 1/3 + 1/4 - 1/6 - 1/7 = 23/84.

**Why this example?** It shows that a piece cancels two houses later, so two pieces survive at each end.

### Brute force

Add the fractions one by one. A question can walk 5000 houses, and the running fraction grows huge, so 20000 questions are far too slow.

### Optimal

Each share splits as 1/k - 1/(k+2). Add them from a to b. The piece -1/(k+2) of house k cancels the piece +1/(k+2) of house k+2. Only +1/a and +1/(a+1) at the start and -1/(b+1) and -1/(b+2) at the end have no partner. So the total is 1/a + 1/(a+1) - 1/(b+1) - 1/(b+2). Use a(a+1)(b+1)(b+2) as the denominator, then divide the top and bottom by their gcd.

## Writing The Solution

Read the input, call `gulal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-two-gap-gulal-fraction-run]]

The time complexity is O(t log b) and the extra space is O(1).

Common mistake: thinking only one piece survives at each end, as when the gap is 1. Another is to divide only by 2.

**In a telescoping sum, the gap between the factors decides how many pieces survive.**
