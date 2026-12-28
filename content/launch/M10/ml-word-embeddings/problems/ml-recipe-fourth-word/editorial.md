## Problem

**Repeat the step from the first word to the second at the third word, and find the other word that points most in that direction.**

```text
Input   Output
1       3 0.911108
5 2 1
5 0
3 4
0 5
-3 4
4 -3
0 1 2
```

The target (-0.4, 1.8) points nearly straight up; word 2 is closest but was given, so word 3 is the answer.

## Understand The Problem

- Only directions matter: words are brought to length 1 before the target is made.
- The target itself is not of length 1, so the score divides by its length.
- A zero vector has score 0, which can still beat words that point away.

> **Note:** Without the rule on given words, this game very often answers with the second or third word itself.

## Coming Up With The Solution

### Example 1: four vectors of very different length

Words (0, 2), (3, 0), (0, -4) become (0, 1), (1, 0), (0, -1). The target is (1, -2) with length 2.236068. A free word (1, -1) scores 2.121320 / 2.236068 = 0.948683. A free word (5, 0) scores 1 / 2.236068 = 0.447214. So (1, -1) wins.

**Why this example?** The word (5, 0) is much longer and still loses, since length does not count.

### Brute force

For each question compute a cosine with every word. With 2000 questions, 3000 words and 20 numbers that is 120 million steps.

### Optimal

Bring all rows to length 1 once. Pick the rows of all first, second and third words and make one table of targets. Its product with the word table gives every dot product. Divide each row by the length of its target. Set the given words to minus infinity. Take the highest score, then the first id close to it.

## Writing The Solution

Read the input, call `fourth_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m V d) and the extra space is O(m V).

Common mistake: Making the target from the vectors as they are. Then the longest of the three decides nearly everything.

**Directions first, then the step, then leave out what was given.**
