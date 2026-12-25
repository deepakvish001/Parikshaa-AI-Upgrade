## Problem

**Find the longest chain in which every word is the previous one plus one letter.**

```text
Input            Output
4                3
to ax ton town
```

to grows into ton, and ton grows into town, so three words are linked.

## Understand The Problem

- The added letter may go anywhere, but the old letters keep their order.
- Chain words can come from any places in the register.
- A lone word is a chain of length 1.

> **Note:** Lengths rise by exactly one along a chain, so no word can appear twice.

## Coming Up With The Solution

### Example 1: two possible parents

Take b, c, bc, ca and bca. Both bc and ca can come before bca. bc is reached from b or c and has chain length 2. ca is reached from c and also has 2. So bca gets 3.

**Why this example?** A word may have several parents, and only the best one matters.

### Brute force

From every word try every longer word and follow all chains. The number of chains explodes, and even comparing all pairs is 400 million checks for 20000 words.

### Optimal

Look at words from short to long. A word of length `L` has only `L` possible parents: delete one letter at each place. Look each one up in a map from word to its best chain length. Then `best[word]` is 1 plus the largest value found. With `L` at most 16 this is a few hundred thousand lookups.

## Writing The Solution

Read the input, call `longestChain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-longest-one-letter-wor-run]]

The time complexity is O(n log n + n · L²) and the extra space is O(n · L).

Common mistake: reading the words in the given order, so a parent is not solved yet when its child asks for it.

**When comparing all pairs is slow, generate the few possible neighbours and look them up.**
