## Problem

**How do you model a fixed set of four shot types and add up their costs quickly?**

```text
Input        Output
5            750
talk 2       4250
fight 3 5    375
retake 1     5375
total all    750
total talk
```

A talk of 2 pages is 750, the fight is 4250 and the retake of shot 1 is 375. All three make 5375, while `talk` holds only the first.

## Understand The Problem

- A retake is a shot that holds another shot.
- A refused retake adds nothing, so numbers count only the shots in the diary.

> **Note:** half of an odd cost is rounded up.

## Coming Up With The Solution

### Example 1: retaking a one page talk

`talk 1` costs 375. `retake 1` costs 188, not 187. Now `total all` is 563 and `total talk` is still 375. `retake 2` answers `no`, because shot 2 is a retake.

**Why this example?** it shows the rounding, the separate kinds and the refusal together.

### Brute force

Keep a list and, for each `total`, look at every shot and test its type. With 50000 shots and 50000 questions that is billions of checks.

### Optimal

Declare `sealed interface Shot permits Talk, Fight, Song, Retake` with `long cost()`. Records give the constructor and fields for free, and each writes its own `cost()`; `Retake` calls the cost of the shot inside it. In `add`, put the cost into a map under the kind of the shot and under `all`. `instanceof` tells the kind, since Java 17 has no pattern `switch` yet. Use `long`: fifty thousand big fights pass the range of `int`.

## Writing The Solution

Make one `Diary`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: keeping the sums in `int`, which silently turns negative.

**Seal the interface when the list of types is closed, and keep sums up to date instead of recounting.**
