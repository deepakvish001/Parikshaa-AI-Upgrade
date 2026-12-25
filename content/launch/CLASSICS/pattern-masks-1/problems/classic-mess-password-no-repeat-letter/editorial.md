## Problem

**Find the greatest length of a joined text of chosen words with no repeated letter.**

```text
Input               Output
4                   10
dal roti chai bun
```

dal gives d, a, l. roti gives r, o, t, i and bun gives b, u, n. All ten letters differ, and adding chai would repeat a or i.

## Understand The Problem

- Each word is taken whole or not at all.
- A word such as `kheer` that repeats a letter can never be taken.
- If nothing can be taken, the answer is `0`.

> **Note:** The order of joining changes the text but not its length, so only the set of chosen words matters.

## Coming Up With The Solution

### Example 1: a long word that blocks two shorter ones

Take the words abcde, abcf and defg. The longest one, abcde, shares letters with both others and gives 5. The words abcf and defg share only f, so they cannot be joined. abcde is still best, with 5.

**Why this example?** It shows that the longest word is not always part of the answer, and that every clash must be checked.

### Brute force

Try every choice of the 20 words, join the chosen words and check the text. That is about a million texts, each built letter by letter. If you also try the words in every order, it becomes 20! orders, far too many.

### Optimal

Turn each word without a repeat into a 26-bit mask. Two words can stand together when their masks share no bit. Start a list with the empty mask. For each word, join it to every mask in the list that it does not clash with, and add the results. The number of bits in a mask is the length. There are at most 2^20 masks.

## Writing The Solution

Read the input, call `longestPassword`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-password-no-repea-run]]

The time complexity is O(2^n) and the extra space is O(2^n).

Common mistake: taking words greedily from the longest down. A long word can block two words that together give more letters.

**When the rule is about which letters are used, one integer holds the whole state.**
