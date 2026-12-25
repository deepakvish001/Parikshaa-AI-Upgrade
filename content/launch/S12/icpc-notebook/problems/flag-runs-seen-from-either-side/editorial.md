## Problem

**Count the distinct substrings of several strings, where a string and its reverse are the same.**

```text
Input   Output
2       5
aab
ba
```

In the ropes aab and ba the runs that can be read are a, b, aa, ab, ba, aab and baa. Pairing each with its reverse leaves a, b, aa, ab and aab.

## Understand The Problem

- A run must lie inside one rope.
- Equal runs count once, wherever they are.
- A palindrome is its own reverse.

> **Note:** The set of all readable strings is closed under reversal.

## Coming Up With The Solution

### Example 1: pairing strings with their reverses

Take the rope abb. Readable either way: a, b, ab, ba, bb, abb, bba, which is 7. The palindromes are a, b, bb, which is 3. So there are (7 + 3) / 2 = 5 sightings: a, b, ab, bb, abb.

**Why this example?** It shows that pairs are counted twice and palindromes once, so adding the palindromes repairs the halving.

### Brute force

Put every run, in its smaller direction, into a set. A rope of 50000 flags has more than a billion runs.

### Optimal

Let D be the number of distinct substrings of all ropes and all reversed ropes. This set is closed under reversal. Each sighting that is not a palindrome appears in it twice and each palindrome once, so D + P counts every sighting twice. Build one suffix automaton over every rope and its reverse, restarting at the root each time and reusing states that already exist; D is the sum of `len(v) - len(link v)`. A palindromic tree over all ropes gives P as its number of nodes without the two roots.

## Writing The Solution

Read the input, call `sightings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flag-runs-seen-from-either-sid-run]]

The time complexity is O(total length) and the extra space is O(total length · 26).

Common mistake: dividing D by 2 without the palindromes, or building a separate automaton for each rope.

**To count up to a symmetry, add the fixed points and halve.**
