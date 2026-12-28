## Problem

**Clean the texts, then give the bot its best exact mark and its best word F1 over the accepted answers.**

```text
Input                       Output
2                           0 0.666667
2                           0 0.500000
The gate near Platform 5!
gate 5
near the platform-5 gate
1
Five, five, FIVE.
five
```

In case 1 `gate 5` shares two words with the bot's four, which gives 2/3. That beats the 4/7 of the other accepted answer, and neither has all the words, so exact is 0.

## Understand The Problem

- The order of the cleaning steps matters: marks go first, articles after.
- A mark is deleted, so `10-30` becomes the one word `1030`.
- Each mark is the best over the accepted answers.

> **Note:** Accepted answers are different good ways to say one thing. Matching one of them well is enough, so we take the largest value and not the mean.

## Coming Up With The Solution

### Example 1: a lost bag

Bot: `bag bag counter`. Accepted: `the bag counter two`. After cleaning, `bag` counts once and `counter` once, so 2 are common. P = 2/3, R = 2/3, F1 = 2/3.

**Why this example?** The bot says `bag` twice but the accepted answer has it once, so one copy earns nothing.

### Brute force

For every word of the bot, look for an equal word that is still free and cross it out. This is right, but it walks the list again for each word.

### Optimal

Count the words of both lists. A word seen x times here and y times there can make min(x, y) pairs, so the sum of the smaller counts is the common number. Test for empty lists before dividing.

## Writing The Solution

Read the input, call `match_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(w).

Common mistake: Using sets. Then a bot that repeats one right word many times still gets full precision.

**Clean both sides the same way, count pairs with repeats, keep the best.**
