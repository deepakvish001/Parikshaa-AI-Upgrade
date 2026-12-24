## Problem

**Build two equal borders from whole strips so that the number of strips used is as large as possible.**

```text
Input       Output
5           4
2 2 2 2 9
```

With four strips of 2 cm and one of 9 cm, the four small strips make borders of 4 and 4 cm.

## Understand The Problem

- Unused strips are allowed.
- Only the count of strips matters, not the border length.
- The answer 0 means no equal pair exists.

> **Note:** A yes or no table for one total is not enough here, because there are two borders at once.

## Coming Up With The Solution

### Example 1: a small box of five strips

Strips 1, 1, 2, 5 and 9. Borders 2 and 1 + 1 are equal and use three strips. Can 5 be matched? The others give at most 4, so no. The answer is 3.

**Why this example?** It shows that the longest strips may be left out.

### Brute force

Give every strip one of three places. For 100 strips that is 3^100 ways.

### Optimal

Two pairs of borders with the same difference behave the same later, so store only the difference `d` and, for it, the most strips used. A new strip of length `x` either stays out, joins the longer border and gives `d + x`, or joins the shorter one and gives `|d - x|`. Write into a copy so each strip is used once. At the end, difference 0 holds the answer, and the empty choice gives 0.

## Writing The Solution

Read the input, call `mostStrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saree-two-borders-most-strips-run]]

The time complexity is O(n · S), S is the total length and the extra space is O(S).

Common mistake: maximising the border length instead of the number of strips.

**For two groups, the difference is often the only state you need.**
