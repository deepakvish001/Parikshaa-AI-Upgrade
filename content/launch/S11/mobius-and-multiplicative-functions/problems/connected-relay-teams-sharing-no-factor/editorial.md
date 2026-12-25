## Problem

**Count the connected station sets whose codes have gcd exactly 1.**

```text
Input   Output
3       2
2 4 3
1 2
2 3
```

The path 2, 4, 3 has 6 connected sets. Three are inside the codes divisible by 2 and one inside those divisible by 3, so 6 - 3 - 1 = 2.

## Understand The Problem

- A team must be connected by its own cables.
- The gcd is over all codes of the team.
- One station is a team too.

> **Note:** The cables come in any order and direction.

## Coming Up With The Solution

### Example 1: one forest for one divisor

Take a star with centre code 5 and three leaves of code 6. For d = 1 there are 8 + 3 = 11 connected sets. For d = 2 only the three leaves remain, each alone, so 3. The same for d = 3, and d = 6 gives 3 with mu = +1. The answer is 11 - 3 - 3 + 3 = 8.

**Why this example?** It shows that the forest for d can be in many pieces.

### Brute force

Try all 2^n sets. That is hopeless beyond about 20 stations.

### Optimal

A set has gcd 1 exactly when the sum of mu(d) over d dividing all codes is 1. So count, for each squarefree d, the connected sets of stations divisible by d. Root the tree; a set is named by its top station, and that station has the product of (1 + ways of each kept child). Each station appears only for its own squarefree divisors, so the total work is small.

## Writing The Solution

Read the input, call `countTeams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:connected-relay-teams-sharing-run]]

The time complexity is O(n · 64 + V log V) and the extra space is O(n · 64).

Common mistake: Assuming the smaller number is the parent, or walking the whole tree for every d.

**Count "all divisible by d", visit only those vertices, then weight by mu.**
