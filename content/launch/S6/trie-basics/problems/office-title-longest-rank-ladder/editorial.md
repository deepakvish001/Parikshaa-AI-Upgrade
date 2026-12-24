## Problem

**Find the size and the last title of the longest ladder of titles.**

```text
Input          Output
5              3 subheadclerk
subheadclerk
head
sub
headboy
subhead
```

`subheadclerk` has `sub` and `subhead` as beginnings, so its ladder has 3 titles. No other title does better.

## Understand The Problem

- A ladder step may add one letter or many.
- Only the beginning of a title counts, not a part in the middle or at the end.
- The answer has two parts: the count and the last title.

> **Note:** All titles that are beginnings of one title are beginnings of each other too, so together they always form a ladder.

## Coming Up With The Solution

### Example 1: a ladder with a big jump

Take `ad`, `admin`, `a` and `adx`. The path of `admin` passes the end marks of `a`, `ad` and `admin`, so it has 3. The path of `adx` also has 3. `admin` comes first in dictionary order, so the answer is `3 admin`.

**Why this example?** A jump of three letters and a tie appear in the same small list.

### Brute force

For every title, test all the titles to see which are its beginnings. That is 900 million tests, too slow.

### Optimal

Insert all titles into a trie and mark where each ends. Walk every title once more, adding 1 for each end mark met, including its own. Keep the title with the largest number, and on a tie the one that is earlier in dictionary order.

## Writing The Solution

Read the input, call `longestLadder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:office-title-longest-rank-ladd-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: asking for every step to add just one letter. A ladder may jump, and then the chain must not be reset at a node without a mark.

**The longest chain of beginnings is the path with the most end marks.**
