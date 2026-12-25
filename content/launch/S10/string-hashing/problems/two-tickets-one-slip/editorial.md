## Problem

**Count the pairs of entries whose codes differ in one position or by one neighbouring swap.**

```text
Input   Output
4 3     4
abc
bac
abd
abc
```

The list has `abc` twice, `bac` and `abd`. Each `abc` meets `bac` and `abd`, which gives 4 pairs.

## Understand The Problem

- All codes have the same length `m`.
- Entries are counted, so a code listed twice counts twice.
- Equal codes are not a pair.

> **Note:** The two rules never hold together: a real swap changes two positions, not one.

## Coming Up With The Solution

### Example 1: one swap and one changed letter

Take `ram`, `arm` and `rat`. Leaving out the third letter, `ram` and `rat` both become `ra_`: one pair. Swapping the first two letters of `arm` gives `ram`: one pair. `arm` and `rat` differ in three places. The total is 2.

**Why this example?** It uses each rule once and has a pair that satisfies neither.

### Brute force

Compare every pair letter by letter. With 100000 tickets that is about 5 billion pairs.

### Optimal

Keep each different code once, with its number of copies `c`. For every position, remove that letter from the hash. Two different codes meet on the same key only if they differ exactly there, and they add the product of their counts. For a swap of letters with `word[i] < word[i+1]`, compute the hash of the swapped code and look it up. The smaller letter rule counts each swap pair once. Use a 61 bit prime and a random base.

## Writing The Solution

Read the input, call `closePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-tickets-one-slip-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: looking up entries one by one, so that two copies of one code meet in the same hole and are counted.

**A hash lets you edit a word in one step, without building the new word.**
