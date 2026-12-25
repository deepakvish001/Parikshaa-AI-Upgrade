## Problem

**Give each actor one of two pagdis with no pagdi used twice and no clashing pair on stage.**

```text
Input   Output
3 4 2   2 1 3
1 2
1 3
3 4
2 4
1 4
```

Pagdi 1 for actor 1 leads to a clash, so actor 1 takes 2 and the others follow.

## Understand The Problem

- One variable per actor: first pagdi or second.
- A pagdi may be wished by thousands of actors.
- A clash is about pagdis, not about particular actors.

> **Note:** Without clashes this is a matching question. The clashes are what need 2-SAT.

## Coming Up With The Solution

### Example 1: a crowded pagdi

Actors can wear (5 or 1), (5 or 2), (5 or 3). Build helpers h1, h2, h3 for pagdi 5. Actor 1 taking it makes h1 true. h1 makes h2 true and stops actor 2 taking it. h2 makes h3 true and stops actor 3. So at most one of the three takes pagdi 5, with about six arrows instead of three pairs.

**Why this example?** With three wishers the saving is small, with 30000 it is the whole solution.

### Brute force

Try all 2^n lists. It works only for a handful of actors.

### Optimal

For each pagdi keep a chain over its wishers. Wisher j gets a helper meaning "someone among the first j has it": the choice implies the helper, the previous helper implies this one, and the previous helper forbids this choice. Every arrow goes with its contrapositive. The final helper of a pagdi means it is on stage, so a clash c d is one rule: last helper of c implies not last helper of d. The graph has about 6n nodes and a few arrows each; find SCCs and read the actor variables.

## Writing The Solution

Read the input, call `pickPagdis`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-pagdi-for-every-actor-run]]

The time complexity is O(n + k + r) and the extra space is O(n + k + r).

Common mistake: writing one clause for every pair of wishers. With one popular pagdi that is 450 million clauses.

**An "at most one" over a long list is a chain of helpers, not all pairs.**
