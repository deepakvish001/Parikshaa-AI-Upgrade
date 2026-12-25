## Problem

**Add names, and say whether any added name matches a pattern with dots.**

```text
Input      Output
5          yes
add dal    yes
add dam    no
find .am
find d.l
find r..
```

The names are `dal` and `dam`. In `.am` the dot becomes `d`, giving `dam`. In `d.l` the dot becomes `a`. For `r..` there is no child `r` at the start, so the answer is no.

## Understand The Problem

- A dot stands for one letter, never for none and never for two.
- The whole name must be used: the start of a name is not enough.
- A search sees only the names added before it.

> **Note:** There are at most 3 dots, so a search never splits into too many paths.

## Coming Up With The Solution

### Example 1: a dot that has to try twice

Add `jai` and `jon`, then search `j.n`. From the root we go to `j`. At the dot we try the child `a`: it has no child `n`, so this path fails. We come back and try the child `o`: it has a child `n`, and a name ends there. The answer is yes.

**Why this example?** The first choice under the dot fails, and only going back finds the name.

### Brute force

Keep every name in a list and compare the pattern with each one. With 5000 names and 5000 searches this is 25 million name comparisons, too slow in Python.

### Optimal

Put the names in a trie, one letter per edge, and mark where names end. A search walks down the tree. For a letter there is one child to follow, or none. For a dot, every child may be right, so try each with the rest of the pattern and stop at the first success. Adding costs the length of the name. Searching touches only paths that agree with the pattern.

## Writing The Solution

Make one `NameBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-dot-search-run]]

The time complexity is O(L) for an add and for a search without dots; a search with dots visits at most the nodes of the trie and the extra space is O(total letters of the names).

Common mistake: following only the first child at a dot, or saying yes without checking the end mark.

**A letter picks one road, a dot tries them all.**
