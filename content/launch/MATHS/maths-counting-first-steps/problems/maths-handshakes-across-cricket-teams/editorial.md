## Problem

**Count the handshakes between players of different teams, plus the handshakes between umpires and players.**

```text
Input     Output
4 1       85
2 3 4 5
```

The teams have 2, 3, 4 and 5 players. Each team shakes with the earlier ones: 0 + 6 + 20 + 45 = 71. The umpire meets all 14 players, so the total is 85.

## Understand The Problem

- A handshake is an unordered pair, so it is counted once.
- Teammates never form a pair, and two umpires never form a pair.
- One team and no umpire gives `0`.

> **Note:** If nobody had a team, n people would make `n * (n - 1) / 2` handshakes. The team rule removes the pairs inside each team.

## Coming Up With The Solution

### Example 1: three small teams

Take teams of 3, 1 and 2 players and no umpire. The first team finds nobody, so it adds 0. The second adds 1 times 3, which is 3. The third adds 2 times 4, which is 8. The total is 11.

**Why this example?** The sizes are all different, so you can see how the count of earlier players grows and feeds the next step.

### Brute force

Try every pair of teams and add the product of their sizes. With 100000 teams there are about 5 billion pairs, which is too slow.

### Optimal

Product rule: between a team of size a and a team of size b there are `a * b` handshakes. Count every handshake at the moment its **later** team arrives. Then the new team of size `s` adds `s * seen`, where `seen` is the number of earlier players. Each pair of teams has exactly one later team, so nothing is missed or counted twice. At the end add `u * seen` for the umpires.

## Writing The Solution

Read the input, call `handshakes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-handshakes-across-cricke-run]]

The time complexity is O(k) and the extra space is O(1).

Common mistake: using `n * (n - 1) / 2` for all players, or keeping the total in a 32-bit number.

**Count each pair once, at the moment its second member arrives.**
