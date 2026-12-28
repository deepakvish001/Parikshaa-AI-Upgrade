## Problem

**Cut each word to its root with a table and suffix rules, then count the pairs joined by mistake and the pairs that failed to meet.**

```text
Input         Output
1             coat coat light light kapd kapda joota joota
8 1 4 3       1 0.040000 1 0.333333
coats 1
coating 2
lightings 3
lighting 3
kapdon 4
kapda 4
joote 5
joota 5
joote joota
s -
ing -
on -
e -
```

`coats` and `coating` both become `coat` though their groups differ: 1 of 25 pairs. `kapdon` becomes `kapd` but `kapda` stays: 1 of 3 pairs.

## Understand The Problem

- The table is asked again after every cut, but its answer is final.
- The longest suffix is chosen only among the rules that leave `m` letters.
- The two shares have different numbers below the line.

> **Note:** The two faults pull against each other. More rules and a small `m` lower `under` and raise `over`.

## Coming Up With The Solution

### Example 1: four words of a toy shop

Words `cars`, `car` (group 1), `caring`, `care` (group 2), rules `s`, `ing`, `e`, all with an empty `new`, `m` 3. All four become `car`. No pair of one group is apart, so `under` is 0. All 4 pairs from different groups are joined, so the over share is 1.

**Why this example?** It shows both faults once each, and a word that needs two rounds.

### Brute force

Compare every pair. With 20,000 words that is 200 million pairs, too many for a plain loop.

### Optimal

Store the rules in a dictionary and try the endings of a word from long to short, starting at the longest that leaves `m` letters. For the pairs, `c` equal labels give `c(c − 1)/2`. Count this for groups, for roots and for the two together. The last number is the pairs that are right, so `over` is the root pairs minus it and `under` is the group pairs minus it.

## Writing The Solution

Read the input, call `root_quality`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · L · S) and the extra space is O(n + r + q).

Common mistake: Taking the longest matching suffix first and testing `m` after that. A shorter suffix that fits is then never tried.

**Pairs that agree on both labels tell you everything about the pairs that do not.**
