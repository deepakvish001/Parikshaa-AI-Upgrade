## Problem

**For every possible desk, find the fewest steps to visit all waiting places when one free lift ride to an already visited place is allowed.**

```text
Input   Output
6 2     4 3 3 3 3 4
1 2
2 3
2 4
4 5
4 6
3 5
```

For desk `1` the needed corridors are four. Two paths from the desk, to `3` and to `5`, cover all four, so he walks 8 - 4 = 4 steps.

## Understand The Problem

- Only corridors between the desk and some waiting place are needed.
- A needed corridor is walked twice, unless he never has to come back through it.
- The lift lets him leave one more branch unreturned.

> **Note:** The answer is asked for every desk, so the work cannot start afresh for each one.

## Coming Up With The Solution

### Example 1: a desk in the middle of three corridors

Take a centre joined to three waiting places, and the desk at the centre. All three corridors are needed. He goes to the first place and takes the lift back, then goes to the second, walks back to the centre and goes to the third. That is 1 + 1 + 1 + 1 = 4 steps, which is 6 - 2.

**Why this example?** It shows that the lift saves one branch and the end of the round saves one more.

### Brute force

For each desk, search over the position, the set of visited places and whether the lift was used. The number of sets doubles with every place, so only tiny trees work.

### Optimal

Let `S` be the needed corridors. The attendant saves one return for every corridor on two paths from the desk, so the answer is `2·S - U`, with `U` the largest union of two such paths. `S` is the size of the subtree joining the waiting places plus the distance from the desk to it. For `U`, one path goes to the farthest waiting place, an end `a` of their diameter. With a second end `b` the union is `(d(s,a) + d(s,b) + d(a,b)) / 2`. The best `b` for every `s` is the farthest target when `b` carries an extra length `d(a,b)`, found again from two diameter ends by breadth first search.

## Writing The Solution

Read the input, call `leastWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:attendant-round-with-one-lift-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: sending the second path to the other end of the diameter. A side branch can add more.

**A walk that need not return saves the length of its last path, and each free jump saves one more path.**
