## Problem

**Count pairs of camps of one zone from which two rangers, walking in step, can meet.**

```text
Input   Output
7 9     2
1 2
2 3
3 4
4 1
4 3
4 5
5 6
6 7
7 5
```

In camps 1 to 4 every round trip has even length, so only camps an even number of steps apart can meet.

## Understand The Problem

- A zone is a strongly connected component of the trails.
- Both rangers walk one trail each minute, so their times are equal.
- A trail to the same camp is a round trip of length 1.

> **Note:** A pair from different zones is never counted.

## Coming Up With The Solution

### Example 1: a square with a short cut

Take the loop 1, 2, 3, 4 and a trail from 3 back to 1. Round trips have lengths 4 and 3, whose common divisor is 1. So a ranger can waste minutes as needed, and all 6 pairs can meet.

**Why this example?** It shows that one extra trail changes the answer from 2 pairs to 6.

### Brute force

Search over pairs of positions from every starting pair. With 40000 camps there are 800 million pairs, too many to search.

### Optimal

Find the zones. In each one, run a BFS from any camp and take g, the gcd of level[a] + 1 - level[b] over its trails. This is the gcd of all round trip lengths. Camps with the same level modulo g can meet after many minutes; camps with different levels modulo g stay in different classes for ever. Count pairs inside each class.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-rangers-same-minute-same-c-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Thinking that two camps of one zone can always meet. A single loop is the counterexample.

**In a strongly connected graph, time matters modulo the gcd of its cycles.**
