## Problem

**Follow a robot that learns once from every real step and `K` times from its memory, and give its final table of scores.**

```text
Input               Output
1                   0.000000 1.000000
3 2 2 1 0.5 0.5 0   4.000000 0.000000
0 1 0 1             0.000000 0.000000
1 0 8 -1
0.9000
0.2000
```

The delivery is worth 8, so the last place learns 4. One rehearsal of the older pair then carries half of that back: 1 for the first place.

## Understand The Problem

- The list of pairs is ordered by first try, the result inside is the newest one.
- The bonus grows with the real steps since the last real try; a rehearsal does not change that number.
- The picks are used one after another, each on the table left by the one before.

> **Note:** Without a memory a reward moves back by one place in each trip. A way of 100 places needs about 100 trips. Rehearsing moves it while the robot is standing still.

## Coming Up With The Solution

### Example 1: a gate that closes

The pair (gate, forward) once gave 10 and now gives -2. alpha is 0.5, gamma 0, kappa 0, the score is 5. The real step makes it 1.5. The memory now says -2, and two rehearsals make it -0.25 and -1.125. With the old result kept, the first one alone would push it back to 5.75.

**Why this example?** It shows that a wrong memory does harm faster than no memory.

### Brute force

Reading the log again before each rehearsal finds the right pair, but 60,000 rehearsals over 2,000 steps are 120 million rows.

### Optimal

One list for the order of first tries, one dictionary for the newest reward, next place and step number. Learning is one small function used by both kinds of step.

## Writing The Solution

Read the input, call `rehearse`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n (K + 1) A) and the extra space is O(S A).

Common mistake: Letting `-1` reach the table as an index. It raises no error: Python takes the last place.

**A real step pays twice: it teaches once now and many times from memory.**
