## Problem

**Among all splits of the name find the one with the largest sum of scores, with fixed rules for ties.**

```text
Input                                 Output
1                                     -6000 2 1 2
6 -9000
ram ramp ur p pur u
-3000 -2500 -3500 -4000 -4500 -4200
rampur
```

`ramp` and `ur` add up to -6000, which is larger than -7500 and -10500, the sums of the other two splits without unknown letters.

## Understand The Problem

- Scores are negative, so each extra piece costs something. A long piece is good only if it is common enough.
- An unknown letter is a real choice, not only a way out.
- With equal sums the count decides, and then the first longer piece.

> **Note:** This is how a unigram tokenizer, for example in SentencePiece, cuts text. The whole-number scores here make ties exact, which sums of decimals would not.

## Coming Up With The Solution

### Example 1: a short name

Take the name `abc`, `a` -10, `ab` -20, `bc` -20, `c` -10, and `miss` -50. From place 2 the best is `c`: -10 with 1 piece. From place 1 it is `bc`: -20 with 1 piece. From place 0, `ab` + `c` gives -30 with 2 pieces, and `a` + `bc` gives the same. The longer first piece wins: `ab`, `c`.

**Why this example?** Both the score and the count are equal, so it shows the last tie rule.

### Brute force

Each gap between letters is cut or not, so a name of 60,000 letters has far too many splits to try.

### Optimal

The rest of the name does not care how we came to it. Go from the end to the start and store for each place the best score and piece count of the rest. At one place at most 12 pieces can begin. Try the long ones first and replace only for a strictly better pair, then follow the stored sizes from the left.

## Writing The Solution

Read the input, call `best_cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(12 · n) and the extra space is O(n).

Common mistake: Going from the left and storing the best way to reach each place. The score is right, but the tie rule then favours a long last piece, not a long first one.

**Decide each place once, with the best rest already known.**
