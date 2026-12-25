## Problem

**Barriers come and go on ranges. Sum the minutes during which each section of a range had exactly one barrier.**

```text
Input      Output
3 5        17
1 0 1 3    12
1 4 2 3
3 9 1 3
2 10 2
3 12 2 3
```

At minute 9, section 1 has 9 slow minutes. Sections 2 and 3 have only 4 each, because the second team closed them at minute 4.

## Understand The Problem

- "Slow" means exactly one barrier. Two barriers stop the count just as zero barriers do.
- Time passes for all sections, not only for those of the event.

> **Note:** A team takes away only its own barriers, so a count never falls below 0.

## Coming Up With The Solution

### Example 1: a tag that must shift

The left half has counts 0 and 1, the right half 1 and 2. The smallest count is 0, and 5 minutes pass. The tag says: 0 minutes for count 0, 5 minutes for count 1. The left half takes it as it is. In the right half the smallest count is 1, so there the tag becomes: 5 minutes for the smallest, 0 for one above.

**Why this example?** Both halves have one slow section, but it sits in a different group of each half.

### Brute force

Look at every section at every event. That is 200000 · 30000 = 6 billion steps.

### Optimal

Counts are never negative, so a count of 1 is the smallest count of the flyover or one above it. Keep for each block the smallest count, the sections at it and the sections one above it. Before an event, give the passed minutes to the right group at the root. A tag has a time for each group. On the way down, compare the smallest counts of the two children. The lower one takes the tag unchanged. A child that is one higher shifts it. A child that is two or more higher takes no time.

## Writing The Solution

Read the input, call `slowMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-barrier-minutes-run]]

The time complexity is O(n + q log n) and the extra space is O(n + q).

Common mistake: comparing a child with the parent's smallest count after the waiting additions have changed it. Compare the two children with each other.

**A tag speaks about groups, so translate it whenever the child names its groups differently.**
