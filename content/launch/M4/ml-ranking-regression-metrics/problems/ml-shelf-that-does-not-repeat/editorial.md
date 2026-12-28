## Problem

**Fill each shopper's page one toy at a time, trading relevance against the likeness to toys already there, then measure coverage and variety.**

```text
Input            Output
1                0 2
4 2 2 3 2        3 2
0.50             0.750000 0.700000
1 0
3 0
0 2
4 3
0 1 2
3 1 2
0.90 0.80 0.60
0.70 0.50 0.40
```

For shopper 1, toy 1 is more relevant than toy 2 but a copy of toy 0, so it loses 0.5 and toy 2 takes the place.

## Understand The Problem

- `lam` near 1 trusts relevance, near 0 it wants difference.
- Coverage looks at all pages together, variety inside each page.
- Candidates are listed in any order; ties go by toy number.

> **Note:** Coverage and variety can disagree: every shopper may get the same well-mixed page, and most of the shop is never seen.

## Coming Up With The Solution

### Example 1: three toys in a plane

Vectors (1, 0), (0, 1), (-1, 0), relevances 0.9, 0.8, 0.5, `lam` 0.5. Toy 0 goes first. Toy 1 now has 0.4 - 0 = 0.4. Toy 2 has 0.25 + 0.5 = 0.75, because its likeness is -1. Toy 2 is second.

**Why this example?** A likeness below 0 raises the value; cutting it off at 0 would pick toy 1.

### Brute force

At every step compare each candidate with all picked toys again. For 40,000 candidates and 40 places that is about 27 million cosines.

### Optimal

Scale the vectors to length 1, leaving zero vectors alone, so a likeness is a plain dot product. A new pick can only raise a candidate's largest likeness, so one comparison with the new toy is enough. All shoppers take their step together. Mark picked toys as minus infinity.

## Writing The Solution

Read the input, call `fresh_shelves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S C k d) and the extra space is O(S C d + m).

Common mistake: Starting the running maximum at 0. The first pick must set it, not join it.

**Relevance picks the first toy; from then on, every pick answers to the page.**
