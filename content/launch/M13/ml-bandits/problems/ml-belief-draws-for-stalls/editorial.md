## Problem

**Play the rounds by drawing one number from every stall's belief, and report the plays and the final beliefs.**

```text
Input                                                                   Output
1                                                                       1 1 1 2
2 4                                                                     0.400000 0.333333
1 1
1 1
1 1
0 1
0 1
1 0
0.65 0.35 0.98 0.07 0.84 0.77 0.63 0.78 0.15 0.41 0.39 0.25 0.45 0.64
```

Stall 1 is played 3 times and ends with 1 win and 2 losses, so its belief is (2, 3). In round 4 stall 2 throws the larger number and loses, which makes it (1, 2).

## Understand The Problem

- The piece a stall takes grows by 1 after each play there.
- Every stall uses up its numbers in every round, played or not.
- Only the result of the played stall is known.

> **Note:** The need for numbers does not depend on the choices: one play adds exactly 1 to one belief, so each round needs 1 number more than the last.

## Coming Up With The Solution

### Example 1: one round with two stalls

Stall 1 has belief (2, 2) and takes 0.8, 0.3, 0.6: sorted 0.3, 0.6, 0.8, so its draw is the 2nd, 0.6. Stall 2 has belief (1, 2) and takes 0.7, 0.9: its draw is the smallest, 0.7. Stall 2 is played though its average is 1/3 against 1/2.

**Why this example?** It shows a stall with a lower average winning the round by a lucky draw, which is how it gets another chance.

### Brute force

Take the smallest number out of a piece until the a-th comes out. A piece with 400 numbers then costs up to 160,000 steps.

### Optimal

Keep one place `at` in the list. For each stall cut the piece of length `a + b - 1`, use a partial sort to bring place `a - 1` right, and move `at` on. After all draws take the first largest, then add the result to `a` or `b` of that stall only. Copy `a` and `b` first.

## Writing The Solution

Read the input, call `play_by_belief`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(kT + N) for N numbers in u and the extra space is O(N).

Common mistake: Playing the stall with the largest average. It looks sensible, but one early loss at the best stall can keep her away for good.

**Let the width of the belief decide how often an option still gets a chance.**
