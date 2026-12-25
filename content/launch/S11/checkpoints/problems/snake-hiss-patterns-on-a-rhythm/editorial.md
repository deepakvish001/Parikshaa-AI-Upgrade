## Problem

**For each k, count repeated substrings whose start distances are all divisible by k.**

```text
Input    Output
abaaba   5
3        4
1 3 2    0
```

The repeated substrings of abaaba are a, b, ab, ba and aba. The letter a has starts 1 apart, the others 3 apart, so k = 3 keeps four of them.

## Understand The Problem

- A pattern must appear at least twice.
- Overlapping appearances count.
- Different patterns, not appearances, are counted.

> **Note:** All differences are divisible by k exactly when the gcd of differences from one fixed place is divisible by k.

## Coming Up With The Solution

### Example 1: a short repeating string

In aaaa the substrings a, aa and aaa repeat and every pair of starts is 1 apart for a and aa. The substring aaa starts at 1 and 2, also 1 apart. So k = 1 counts 3 and k = 2 counts 0.

**Why this example?** It shows that overlapping places pull the gcd down to 1.

### Brute force

Store every substring with all its starts. There are about a billion substrings for 50000 letters.

### Optimal

In a suffix automaton, the strings of one state end at the same places, so they share their gcd; there are len minus len of the link of them. Process states from long to short and give the parent a position, a gcd and a count: the new gcd also includes the distance between the two stored positions. Add each state seen at least twice into total[gcd]. The answer for k is the sum of total at the multiples of k.

## Writing The Solution

Read the input, call `rhythmCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:snake-hiss-patterns-on-a-rhyth-run]]

The time complexity is O(n log n + q · n / k) and the extra space is O(n).

Common mistake: Combining only the children's gcds and forgetting the distance between positions of different children.

**A gcd of a whole set merges from parts with one extra difference between their representatives.**
