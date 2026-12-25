## Problem

**Close one or two roads so that the city falls into exactly two parts whose crowds are as equal as possible.**

```text
Input         Output
6 6           1
7 2 4 1 6 3
1 2
2 3
3 4
4 5
5 1
6 1
```

The city is a ring of five and locality 6 on a single road. Closing 2-3 and 5-1 leaves 11 against 12 thousand, and no choice gives 11.5 each.

## Understand The Problem

- One closed road is enough if it is the only link between two parts.
- Two such roads give three parts, which is not allowed.
- In a city where every split needs three roads the answer is `-1`.

> **Note:** The difference of the parts is `|total - 2 · part|`, so the part nearest to half of all people wins.

## Coming Up With The Solution

### Example 1: a ring where both closed roads are in the tree

Take the ring 1, 2, 3, 4 with people 1, 5, 4, 2. The total is 12. Walk from 1 to 2, 3, 4: the people below the tree roads are 11, 6 and 2. The part 11 - 6 = 5 is locality 2 alone. The part 6 against 6 is exact, so the answer is 0.

**Why this example?** All four ring roads split the city in pairs, so the whole ring is one group.

### Brute force

Close every pair of roads and look at the parts. With 50000 roads this is over a billion pairs.

### Optimal

Take a depth-first walk tree. Give every road outside it a random 60-bit code, and every tree road the XOR of the codes whose round trips use it. Code 0 means the road splits the city alone. Two roads with equal codes are used by the same round trips, so together they split it. Tree roads of one group lie on one way to the root. The part between two of them is a difference of two subtree sums. Sort each group and move two pointers to the difference nearest to half.

## Writing The Solution

Read the input, call `fairestSplit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-rallies-kept-apart-run]]

The time complexity is O(n + m · log m) and the extra space is O(n + m).

Common mistake: using small codes such as road numbers. Then unrelated roads get equal codes.

**Equal XOR codes find the pairs of roads that cut together, and subtree sums tell what they cut off.**
