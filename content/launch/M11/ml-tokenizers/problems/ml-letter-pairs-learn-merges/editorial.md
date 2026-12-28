## Problem

**Join the most frequent neighbour pair again and again, and report every join with its count and the final number of tokens.**

```text
Input         Output
1             3 13
3 3           12 9 9
5 3 40 12 9   40 256 5
2 2 40 12     77 256 4
4 3 77 12 9
```

(12, 9) wins with 9, then 256 meets 40 five times and 77 four times, and 13 tokens are left.

## Understand The Problem

- The weight of a word multiplies everything that happens inside it.
- A new token takes part in the next rounds like any symbol.
- Counting looks at every place, joining uses a symbol only once.

> **Note:** The list of joins, in this order, is the whole tokenizer. New text is cut by using the same joins again.

## Coming Up With The Solution

### Example 1: one word, `7 7 7 8`, seen 2 times

The pair (7, 7) has two places, so its count is 4; (7, 8) has 2. The join gives `256 7 8`. Now (7, 8) and (256, 7) both have 2. The smaller first number is 7, so (7, 8) becomes 257 and the word is `256 257`.

**Why this example?** It shows overlapping places, the join from the left and a tie with a new token in it.

### Brute force

Count every pair of every word again in each round. With 150 rounds and 30,000 symbols that is some millions of steps, and on a real text of a billion symbols it never ends.

### Optimal

Count once at the start and note for each pair the words that hold it. When a pair is joined, visit only those words: take all their old pairs out of the counts, rewrite the word, and put the new pairs in. Pairs that fall to 0 leave the table. The best pair is found with the key count, then first number, then second.

## Writing The Solution

Read the input, call `learn_joins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S + k·P + changed words) and the extra space is O(S).

Common mistake: Letting the dictionary's order decide a tie. The result then changes when the words are shuffled.

**Join the most frequent pair, and repair only the words that felt it.**
