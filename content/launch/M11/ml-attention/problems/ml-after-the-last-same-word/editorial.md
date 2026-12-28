## Problem

**Choose four matrices so that a fixed layer finds the latest earlier same word and copies the word after it.**

```text
Input           Output
1               1 2 3 2 0 0
4 6 1
6 1 2 3 1 0 1
```

At place 5 the word is 1. Places 1 and 4 come right after a 1; place 4 is later and holds 0, so the guess is 0.

## Understand The Problem

- The wanted place is the one **after** the old word, and its previous word is my word.
- That place is never later than me, so the mask allows it, even when it is my own place.
- The matrices depend only on `words` and `longest`.

> **Note:** Trained language models grow a pair of heads that does this. An earlier layer first writes the previous word into each place; here the table already has it.

## Coming Up With The Solution

### Example 1: five places

Take "a b a c a" with a bonus of 6 for each place and a match worth 30, after the division. For the last "a", places 1 and 3 have an "a" before them: 36 and 48. The others have 0, 12 and 24. Place 3 wins and holds "c".

**Why this example?** It shows the two duties of the numbers: 30 is more than any bonus here, and a step of 6 makes the winner about 160,000 times as heavy as place 1.

### Brute force

Playing the game directly is easy with a loop, but the task allows only four matrices and one fixed layer.

### Optimal

Let the query hold its own word times a big number and one extra 1. Let the key hold its previous word and, in the extra column, a bonus of `step` times its place. The score is then the match plus the bonus. With `step` 6 times $\sqrt{d}$, each earlier match is about 400 times lighter than the next, so all of them together stay far below the winner. With the match worth `longest` steps, no place without a match can win. With no match the latest place, my own, wins. The value carries the place's own word, and $W_{O}$ passes it on.

## Writing The Solution

Read the input, call `wire_layer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(D · words) to fill the matrices and the extra space is O(D · words).

Common mistake: Giving the match a fixed worth. It works in short texts and fails when the bonus of a late place grows past it.

**Match on the previous word, break ties with the place, and copy the word that stands there.**
