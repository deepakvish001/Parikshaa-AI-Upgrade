## Problem

**Choose the most costumes so that none can ever be turned into another chosen one.**

```text
Input   Output
4 3     2
1 2     3 4
2 3
1 4
```

Costume 1 reaches all others. Among 2, 3 and 4, costume 2 becomes 3, so at most two of them fit, for example 3 and 4.

## Understand The Problem

- A chain of rules connects two costumes even through unchosen ones.
- Rules never form a cycle.
- Any largest group is accepted.

> **Note:** The list is as important as the size.

## Coming Up With The Solution

### Example 1: two chains that share their middle

Take rules 1 to 3, 2 to 3, 3 to 4 and 3 to 5. Costumes 1 and 2 are unrelated, and so are 4 and 5. Everything else passes through 3, so the answer has 2 costumes.

**Why this example?** Matching only direct rules would allow 3 costumes here, because it does not see that 1 reaches 4.

### Brute force

Try every group and test every pair. With 200 costumes this cannot finish.

### Optimal

First find all pairs where one costume can become another. The fewest chains that cover all costumes is n minus a maximum matching between "from" and "to" copies over these pairs, and by Dilworth's theorem that is also the size of the largest group. To print the group, take the minimum vertex cover by Koenig: start at the unmatched left copies and follow edges to the right and matched edges back. A costume whose left copy is reached and right copy is not reached touches no cover node, so these costumes are unrelated and there are n minus matching of them.

## Writing The Solution

Read the input, call `largestGroup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:costumes-that-cannot-become-ea-run]]

The time complexity is O(n · m + n^3) and the extra space is O(n^2).

Common mistake: returning the largest layer of the graph, which can be much smaller than the answer.

**Largest set with no relation = fewest chains = n minus matching on the closure.**
