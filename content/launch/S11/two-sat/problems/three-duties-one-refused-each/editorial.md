## Problem

**Give each person one of the two duties they accept so that all "same" and "different" demands hold.**

```text
Input   Output
3 2     CCS
LSC
1 2 1
2 3 0
```

Person 1 and person 2 must be equal. Their only common duty is C. Person 3 must differ from C and takes S.

## Understand The Problem

- Three duties exist, but each person really has only two.
- A demand talks about two people, never more.
- Any valid plan is accepted.

> **Note:** With three free choices per person this would be graph colouring, which has no fast method. The one refusal is what makes it easy.

## Coming Up With The Solution

### Example 1: a chain that forces a duty

Refusals are L, L, S. Demand one says persons 1 and 2 differ, demand two says persons 2 and 3 are the same. Person 2 takes S or C and person 3 takes L or C, so both of them take C. Person 1 must differ from C and takes S. The answer SCC is valid.

**Why this example?** It shows how a refusal of one person limits another person through a "same" demand.

### Brute force

Try both allowed duties for every person and check all demands. That is 2^n plans, hopeless for 50000 people.

### Optimal

Let the variable of a person mean "takes my first allowed duty"; its negation means the second one. So each (person, duty) pair is a literal or does not exist. For every duty of a "different" demand, the two literals cannot both be true. For a "same" demand, one literal implies the other; if the other does not exist, the first literal implies its own negation. Add each arrow with its contrapositive, find the strongly connected components, and fail if a variable shares one with its negation. Otherwise pick the literal whose component comes first in Tarjan's numbering.

## Writing The Solution

Read the input, call `dutyPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-duties-one-refused-each-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: handling "same" only when both people can take the duty. When one of them cannot, the other must be stopped from taking it too.

**When each variable has only two values left, think 2-SAT.**
