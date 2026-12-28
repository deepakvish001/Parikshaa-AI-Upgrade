## Problem

**Guess a missing rating from what the most similar critics thought of the film, measured from each critic's own average.**

```text
Input     Output
1         2.14589803
4 4 1 2
1 2 3 0
2 4 5 5
5 3 1 1
4 0 5 3
0 3
```

Two critics who usually give 4 help a critic who usually gives 2. One liked film 3, one did not; the closer one weighs a little more, so the guess is just above 2.

## Understand The Problem

- A critic's average uses only the cells that are filled.
- Helpers must have rated the film and must have a positive likeness.
- The three fallbacks: own average, average of all stars, and the cut to 1 to 5.

> **Note:** The deviations of a critic who gives everybody the same star are all 0. Such a critic says nothing about taste; the rule makes the likeness 0 instead of dividing by 0.

## Coming Up With The Solution

### Example 1: three friends

A gave 2, 4 (average 3). B gave 1, 3, 5 (average 3), C gave 5, 4, 3 (average 4). Film 3 for A: deviations on the shared films are A −1, +1; B −2, 0; C +1, 0. The likeness with B is 2 / (1.4142 × 2) = 0.7071 and with C −0.7071. Only B helps: 3 + 2 = 5.

**Why this example?** C gave 3 stars to film 3, and mixing plain stars would drag the guess down for no reason.

### Brute force

For each question compare the critic with all others film by film: 4,000 questions × 400 critics × 250 films is 400 million steps.

### Optimal

Build the deviation table `D` with 0 in the empty cells and the 0/1 table `B`. `D` times its transpose gives all tops, the squares of `D` times the transpose of `B` give the bottoms. Then each question filters one row of the likeness table, sorts it with a stable sort, keeps `k` and mixes their deviations.

## Writing The Solution

Read the input, call `guess_stars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · m + q · n log n) and the extra space is O(n^2 + n · m).

Common mistake: Choosing the `k` nearest critics before asking who has seen the film. Often none of them has.

**Compare moods, not marks: every critic is measured from their own middle.**
