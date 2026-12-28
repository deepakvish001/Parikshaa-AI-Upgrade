## Problem

**Count the signs of chat words in `B` boxes chosen by a hash, and count the pairs of different words that share a box.**

```text
Input            Output
1                0 1 0 -1 1
2 5              0 -1 0 -1 0
3 bhai aaj kal   2
2 garam chai
```

"aaj" and "garam" meet in box 1 with signs +1 and -1, and "kal" and "chai" meet in box 3, both with -1. So there are 2 clashes.

## Understand The Problem

- The hash uses only the letters, so a word gets the same box and sign in every chat.
- The table has `B` columns however many words people invent.
- Clashes are counted over the whole case, on different words.

> **Note:** The price of having no list is that two words may share a column. The sign makes such a mix cancel on average, where plain counts would only grow.

## Coming Up With The Solution

### Example 1: one chat, four boxes

Take `B = 4` and the chat "theek chai theek yaar". All three words fall into box 0: "theek" with +1, "chai" with -1, "yaar" with +1. The box gets 1 - 1 + 1 + 1 = 2. There are 3 different words in it, so 3 * 2 / 2 = 3 clashes.

**Why this example?** It has a repeat, a cancelling sign and three words in one box, the three places where counts go wrong.

### Brute force

Hash every written word again and compare each pair of different words. With 20000 different words that is 200 million pairs.

### Optimal

Keep a dictionary from word to its box and sign, so each different word is hashed once. Collect the row, box and sign of every written word and add them with `np.add.at`, which counts repeated cells properly. For the clashes count how many different words each box holds, c, and add c * (c - 1) / 2.

## Writing The Solution

Read the input, call `fill_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(letters + n · B) and the extra space is O(n · B + D).

Common mistake: Counting lost boxes. Different words minus used boxes gives 2 for three words in one box, but there are 3 pairs.

**The hash replaces the word list, and you pay with a few shared boxes.**
