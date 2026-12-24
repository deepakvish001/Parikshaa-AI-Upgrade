## Problem

**Find the shortest stretch of notifications in which at least `k` apps each appear twice or more.**

```text
Input           Output
7 2             4 4
2 5 2 8 8 5 5
```

Apps 8 and 5 both appear twice in positions 4 to 7. Other good stretches, such as positions 1 to 5, are longer.

## Understand The Problem

- The stretch is made of neighbours; you cannot skip notifications.
- An app that appears 5 times is still only one noisy app.
- The output is the start and the length, not the apps.

> **Note:** In an interview, first ask what "noisy" means for three copies, and what to print when nothing works. Then give the simple two-loop idea before the faster one.

## Coming Up With The Solution

### Example 1: cutting more than once

Take 4 1 2 2 4 4 with k = 1. The first good stretch ends at position 4, and it is 4 1 2 2. Cut 4: still good. Cut 1: still good. Now it is 2 2, of length 2, starting at position 3. Cut once more and it is no longer good. Later 4 4 also has length 2, but it starts later, so it loses.

**Why this example?** It shows that the left end may move several times after one step on the right.

### Brute force

From every start, walk right until `k` apps are noisy. With 100000 notifications that is about 5 billion steps.

### Optimal

A longer stretch never loses a noisy app. So for a growing right end, the best left end only moves forward. Count each app, and keep how many apps have count 2 or more. While that number reaches `k`, save the stretch if it is strictly shorter, then remove the leftmost notification.

## Writing The Solution

Read the input, call `noisyStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-run-of-repeat-apps-run]]

The time complexity is O(n) and the extra space is O(number of apps).

Common mistake: changing the noisy number on every count change. It changes only between 1 and 2.

**When a good stretch stays good after growing, slide both ends forward.**
