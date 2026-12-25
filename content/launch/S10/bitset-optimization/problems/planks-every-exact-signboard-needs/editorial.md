## Problem

**List the planks that are part of every filling of width w.**

```text
Input     Output
4 9       1
3 6 2 1   2
```

Only 3 + 6 and 6 + 2 + 1 make 9. The plank of 6 is in both, so it is the only needed one.

## Understand The Problem

- A plank is needed when the others cannot make w.
- If nothing makes w, the answer is -1, not an empty list.
- Equal widths are separate planks.

> **Note:** Removing one plank leaves a part before it and a part after it.

## Coming Up With The Solution

### Example 1: two equal planks among others

Take planks 5, 2, 2 and w = 7. The fillings are 5 + 2 with either plank of 2. Plank 1 is needed. Neither plank of 2 is, because the other one can replace it.

**Why this example?** Equal planks cover for each other, which a rule about widths alone would miss.

### Brute force

Redo the subset sum without each plank in turn. That is 2000 times 2000 passes over 200000 bits.

### Optimal

Store the totals of every prefix. Walking backwards, keep a bitset in which bit s means the later planks can make w - s; start with only bit 0 of the need met, that is bit w, and OR it with itself shifted down by each width. Plank i is needed exactly when prefix and suffix bitsets have no common bit.

## Writing The Solution

Read the input, call `neededPlanks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:planks-every-exact-signboard-n-run]]

The time complexity is O(n · w / 64) and the extra space is O(n · w / 64).

Common mistake: checking each side alone. A filling often takes some planks from both.

**Without one item means prefix plus suffix, and matching them is a single AND.**
