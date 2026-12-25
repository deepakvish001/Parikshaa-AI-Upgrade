## Problem

**After each key press, count the different non-empty substrings of the current message.**

```text
Input   Output
ab<a    1
        3
        1
        2
```

The message goes "a", "ab", "a", "aa", with 1, 3, 1 and 2 different phrases.

## Understand The Problem

- A letter is added at the end, and `<` removes the last one.
- The count is for the message as it is now, not for everything ever typed.
- `<` on an empty message changes nothing.

> **Note:** All keys are known before we start, so we may build the structure for every future message first.

## Coming Up With The Solution

### Example 1: two branches that share endings

Type "ba": phrases "b", "a", "ba", so 3. Erase "a" and type "b": the message is "bb" with phrases "b" and "bb", so 2. The two versions "ba" and "bb" are two children of "b" in the tree of messages.

**Why this example?** It shows that erasing returns to an old node, and that a new letter may start a new branch.

### Brute force

After each key, put all substrings in a set. That is about n^3 work, and even one linear scan per key is 70000 squared.

### Optimal

The messages form a trie. Build one suffix automaton over the trie, parents before children. A phrase of the message is a suffix of one of its prefixes. So the answer is the total length of the union of the paths, in the suffix link tree, from the root to the states of all current prefixes. Keep those states sorted by DFS order. A new state x adds len(x) minus the larger of len(lca(left, x)) and len(lca(x, right)). Erasing removes the last state and restores the old count.

## Writing The Solution

Read the input, call `countPhrases`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-erase-key-phrase-tal-run]]

The time complexity is O(n · 26 + n log n) and the extra space is O(n · 26).

Common mistake: rebuilding or undoing the automaton while walking the keys. One erase can undo work that costs a lot, again and again.

**When strings only grow and shrink at the end, think of a trie and solve it offline.**
