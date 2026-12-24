## Problem

**For each ask, say if the letters are a surname, only the start of one, or neither.**

```text
Input        Output
6            FULL
add sharma   START
ask sharma   FULL
ask shar     NONE
add shar
ask shar
ask sen
```

`sharma` was added, so it is FULL, and `shar` is only its START. After `add shar`, the same letters are FULL.

## Understand The Problem

- The register changes between the asks, so answer each one at its own time.
- An ask never changes the register.
- FULL wins when both FULL and START are true.

> **Note:** Every node of the trie is the start of at least one added surname, because only `add` makes nodes.

## Coming Up With The Solution

### Example 1: a surname that hides inside a longer one

Add `anand`. The letters `an` are START, and `anand` is FULL. Now add `an`. The letters `an` become FULL, while `ana` is still START. The letters `nan` are NONE, because no surname begins with them.

**Why this example?** The same node changes its answer when an end mark appears on it.

### Brute force

Keep a list and search it at every ask. With about 20000 adds and 20000 asks that is 400 million comparisons.

### Optimal

Use a trie. For `add`, walk the letters, make missing nodes, and mark the last node as an end. For `ask`, walk the letters without making nodes. If a letter is missing, the answer is NONE. If the last node has the end mark, it is FULL, else START. Each line costs only its own length.

## Writing The Solution

Read the input, call `answerRegister`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-surname-full-or-start-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: saying FULL just because the path exists. The end mark is what separates a word from a beginning of a word.

**A trie needs an end mark to know where words stop.**
