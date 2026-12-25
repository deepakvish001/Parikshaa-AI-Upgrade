## Problem

**How do you label each tag by its beginning and its ending when there are several choices for both?**

```text
Input       Output
4 2 1       BOTH
SP          URGENT
X-          FRAGILE
-G          PLAIN
SPdelhi-G
X-pune
kota-G
spagra
```

`SPdelhi-G` begins with `SP` and ends with `-G`, so it is `BOTH`. `X-pune` only begins well, `kota-G` only ends well, and `spagra` differs in case.

## Understand The Problem

- A prefix counts only at the start and a suffix only at the end.
- An empty list of choices matches no tag at all.

> **Note:** the choices have different lengths, so one fixed slice cannot test them all.

## Coming Up With The Solution

### Example 1: bags for the night train

Let the prefixes be `R` and `NT` and the suffix be `9`. The tag `NT409` starts with `NT`, the second choice, so it is urgent, and it ends with `9`, so the answer is `BOTH`. The tag `aR90` has `R` and `9` inside but starts with `a` and ends with `0`, so it is `PLAIN`.

**Why this example?** it shows that only the two ends of the tag matter.

### Brute force

For every tag, loop over all prefixes and compare a slice of the same length, then do the same for the suffixes. With 2000 tags and 40 choices this is quick enough, but it takes two inner loops and two flags.

### Optimal

`startswith` and `endswith` accept a tuple and return `True` when any member fits. Make the two tuples once, before the loop over tags. For each tag, take both answers as booleans and choose the word, testing the case with both first. An empty tuple gives `False` by itself, so no special code is needed.

## Writing The Solution

Read the input, call `sort_tags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * (p + s) * L) and the extra space is O(n).

Common mistake: passing the list directly, which raises `TypeError`, or using `in`, which also finds the text in the middle of the tag.

**Many beginnings or endings go into one call, as a tuple.**
