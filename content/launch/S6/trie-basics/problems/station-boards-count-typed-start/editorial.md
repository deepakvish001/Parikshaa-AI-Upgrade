## Problem

**For each typed text, count the boards whose name starts with it.**

```text
Input      Output
3 4        2
rampur     3
ramnagar   1
raipur     0
ram
ra
raipur
pur
```

`rampur` and `ramnagar` start with `ram`, so the first answer is 2. All three names start with `ra`, so the second is 3.

## Understand The Problem

- Each line of the list is one board, even if the name is repeated.
- A name equal to the typed text also starts with it.
- The answer can be 0.

> **Note:** The typed text is matched only at the start of a name, never in the middle.

## Coming Up With The Solution

### Example 1: names that share their first letters

Take the names `goa`, `gonda` and `gaya`. The node `g` is passed by 3 names, and the node `go` by 2. So the typed text `go` gets 2, and `ga` gets 1. For `gu` there is no node, so the answer is 0.

**Why this example?** The three names split at different depths, so each node has its own number.

### Brute force

Test all 30000 names for each of the 30000 typed texts. That is 900 million tests, which is too slow.

### Optimal

Build a trie: one node for every different start of a name. When you insert a name, walk letter by letter, make a node if it is missing, and add 1 to the counter of each node you reach. For a typed text, follow its letters. If a letter is missing, print 0. Otherwise print the counter of the last node. The whole work is one step for every letter of the input.

## Writing The Solution

Read the input, call `countStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:station-boards-count-typed-sta-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: counting only the names that are exactly the typed text. The counter must be kept on every node of the path, not only on the last one.

**A counter on every trie node answers "how many start with this" in one walk.**
