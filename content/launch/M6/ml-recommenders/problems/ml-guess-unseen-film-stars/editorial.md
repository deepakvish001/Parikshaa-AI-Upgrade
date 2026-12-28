## Problem

**Guess held-back stars from filled cards, closely enough that the root mean squared error stays under the bar.**

```text
Input                 Output
1041 4 4 10 3 0.518   1.2887
3 2 3                 1.0887
1 3 3                 3.4486
1 2 4.5
0 0 2.5
1 0 3.5
0 2 3
3 0 3
1 1 1.5
2 3 4
2 1 1.5
3 1
0 1
2 0
```

The guess for member 3 and film 1 adds the average 2.95, the member's −0.30 and the film's −1.36, which is 1.2887.

## Understand The Problem

- The bar lies above what this simple model reaches and below what the average or the film's average alone reaches.
- A member or a film without a card gets the part 0, so the other parts carry the guess.
- Guesses are cut to 1 to 5, since no real star lies outside.

> **Note:** This baseline is where every rating model starts. Taste comes later: a model of tastes only has to explain what these three parts leave over.

## Coming Up With The Solution

### Example 1: two members, two films

Strict S gave film X 3. Generous G gave X 5 and Y 4. The average is 4. On raw stars S lies 1 below it and Y exactly on it, so the guess for S and Y would be 3. But on X the two members differ by 2, so S should give Y about 4 − 2 = 2. Going round without damping settles at 2; damping 0.5 stays at 2.94, since three cards prove little.

**Why this example?** S and G met on one film only, and that one meeting is enough to compare them.

### Brute force

Every part is the damped average of what the others leave, which is a set of linear equations. Elimination on 2,500 unknowns is over 5 billion steps.

### Optimal

Solve the same equations by going round. With the members' parts fixed, each film's part is the sum of its leftovers over its count plus 0.5; `np.bincount` with weights does all films at once. Then do the members. Some tens of rounds are enough, and a round costs only `n` steps.

## Writing The Solution

Read the input, call `guess_stars`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · (n + members + films)) and the extra space is O(n + members + films).

Common mistake: Measuring both parts on the raw stars. If strict members choose good films, the two errors hide each other in the cards you see and show up in the guesses.

**Measure each side on what the other side leaves over.**
