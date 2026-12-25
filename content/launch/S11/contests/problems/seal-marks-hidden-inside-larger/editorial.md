## Problem

**Count, for every seal word, its matches in the chain that are not inside any other match.**

```text
Input    Output
kanana   1 2 0
3
kan
ana
na
```

In `kanana` both `na` circles sit inside `ana` circles, so `na` gets 0 while `kan` keeps 1 and `ana` keeps 2.

## Understand The Problem

- A circle is a match of one word at one place.
- Containment is judged against all circles, also ones that are themselves rubbed out.
- Words are different, so two circles never cover exactly the same links.

> **Note:** The total number of circles can be far larger than the input, so we must not draw them all.

## Coming Up With The Solution

### Example 1: A small drawing

Take `bcbc` with words `bc` and `cb`. Circles are links 1-2, 2-3 and 3-4. None lies inside another, so `bc` keeps 2 and `cb` keeps 1.

**Why this example?** Overlap alone never removes a circle; only full cover does.

### Brute force

List every circle and compare each pair. With nested words like `a`, `aa`, `aaa` there are about 10^8 circles, so even listing them is too slow.

### Optimal

At one end link only the longest circle can survive, because the others lie inside it. A trie with fail links gives that longest word for each link in linear time. A circle ending at link `i` can be covered only by a circle ending at `i` or later. So go from right to left and keep the smallest start among the longest circles seen. The current one survives exactly when its start is strictly smaller.

## Writing The Solution

Read the input, call `seenStamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seal-marks-hidden-inside-large-run]]

The time complexity is O(|s| + total word length) and the extra space is O(total word length · 26 + |s|).

Common mistake: Following every fail link at every link, which is quadratic on nested words.

**When only maximal matches matter, keep one candidate per end and sweep once.**
