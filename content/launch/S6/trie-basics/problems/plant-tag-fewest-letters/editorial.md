## Problem

**For each plant, find the length of its shortest tag that no other name starts with.**

```text
Input      Output
5          4 4 2 3 4
neem
neelgiri
nimbu
ban
banyan
```

`neem` and `neelgiri` are the same for three letters, so both need 4. `nimbu` needs 2, because `ni` is only its own.

## Understand The Problem

- A tag is always the beginning of the name.
- All names are different.
- A name that starts another one has no clear tag, so its whole length is printed.

> **Note:** A tag is clear exactly when one single name passes through its node.

## Coming Up With The Solution

### Example 1: two close names and one far one

Take `chir`, `chikoo` and `bel`. The node `b` has 1 name, so `bel` needs 1 letter. The nodes `c`, `ch` and `chi` have 2 names each. At the fourth letter the two names part, so `chir` needs 4 and `chikoo` needs 4.

**Why this example?** The two close names share three letters, so you see the count drop only at the fourth.

### Brute force

Try every tag length for every name and test it against all other names. With 20000 names this is hundreds of millions of tests.

### Optimal

Insert all names into a trie and add 1 on each node a name passes. Then walk each name again. Stop at the first node whose count is 1; its depth is the answer. If the walk ends first, the answer is the length of the name.

## Writing The Solution

Read the input, call `tagLengths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:plant-tag-fewest-letters-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: forgetting the name that is the start of another one, and printing its length plus 1.

**The place where a word becomes alone in the trie is its shortest tag.**
