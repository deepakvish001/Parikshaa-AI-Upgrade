## Problem

**Count the deploys that receive no blame from any crash alert.**

```text
Input         Output
4 4 5         3
10 20 23 40
3 18 24 46
```

The alerts at 3, 18 and 46 are blamed on nobody, and 24 goes to the deploy at 23. So three of the four deploys are quiet.

## Understand The Problem

- `deploys` is strictly increasing and `alerts` never decreases.
- A deploy takes alerts from its own minute up to `w` minutes later.
- The next deploy takes over from its own minute, even if the old window is still open.

> **Note:** Only the first alert at or after a deploy matters: if it is too late or too far, all later ones are too.

## Coming Up With The Solution

### Example 1: a new deploy cuts an old window

Take deploys at 2 and 6, `w = 10`, and one alert at 7. The deploy at 2 sees 7 as its first alert, but 7 is not before 6, so it is quiet. The deploy at 6 gets the blame. The answer is 1.

**Why this example?** It shows the most common slip, which is to forget the next deploy.

### Brute force

For each deploy, scan all alerts. With 40000 of each that is 1.6 billion checks, too slow.

### Optimal

Keep a pointer `j` to the first alert not earlier than the current deploy. It only moves forward. The deploy is loud if alert `j` exists, is at most `w` minutes later, and comes before the next deploy. Every other deploy is quiet. Each pointer moves at most `n + m` times in all.

## Writing The Solution

Read the input, call `safeDeploys`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:deploys-with-no-alert-after-run]]

The time complexity is O(n + m) and the extra space is O(1) extra.

Common mistake: skipping the alert that comes in the same minute as the deploy.

**When both lists are sorted, one pointer in each is enough.**
