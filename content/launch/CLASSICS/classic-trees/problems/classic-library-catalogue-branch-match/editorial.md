## Problem

**Is the old chart exactly one card of the catalogue together with everything below it?**

```text
Input   Output
4 2     1
7 2 3
4 4 0
9 0 0
2 0 0
4 2 0
2 0 0
```

Card 2 of the catalogue has code 4, a left card with code 2, and nothing else. The chart is the same, so the answer is 1.

## Understand The Problem

- A branch starts at one card and takes all cards below it. You cannot drop some of them.
- Left and right matter: the same codes on the other side make a different tree.
- Codes may repeat, so many cards can be a possible start.

> **Note:** Card numbers only tell how the cards are joined. Two trees are compared by codes and shape, never by numbers.

## Coming Up With The Solution

### Example 1: a match that needs the second try

Catalogue: code 8 on top, then code 8 as its left child, then code 3 as the left child of that. Chart: code 8 with a left child 3. Starting at the top card fails, because its left child has code 8 and not 3. Starting at the second card, both the codes and the missing places agree, so the answer is yes.

**Why this example?** The first card with the right top code is not the answer. Every start must be allowed.

### Brute force

Take each catalogue card as the start and compare pair by pair. With repeated codes in a long chain, each start can walk thousands of cards, which gives about 100 million steps.

### Optimal

List a tree as card, then left part, then right part, and write a mark such as 20001 for a missing child. With marks, one list describes only one tree, and every branch is one unbroken piece of the big list. So the question becomes finding a pattern in a text. KMP does it in linear time: it remembers how much of the pattern still fits after a mismatch, and never goes back in the text. Build both lists with a stack, so a long chain causes no deep recursion.

## Writing The Solution

Read the input, call `isBranch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-catalogue-bran-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: leaving out the marks for missing cards. Then two different shapes give the same list, and you say yes to a wrong chart.

**Preorder with null marks turns a tree into a string that describes it completely.**
