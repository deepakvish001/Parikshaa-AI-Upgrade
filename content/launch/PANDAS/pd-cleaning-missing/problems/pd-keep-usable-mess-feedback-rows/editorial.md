## Problem

**How do you keep the slips that have both a roll number and a rating?**

```text
Input        Output
1            2 1 3
3
12 4 good
15 - late
21 5 tasty
```

Slips 1 and 3 are complete. Slip 2 has no rating, so two slips are kept: 1 and 3.

## Understand The Problem

- `roll` and `rating` are needed.
- `comment` may be blank.
- A rating of 0 is a real rating.

> **Note:** a blank comment is normal and must not cost a student the vote.

## Coming Up With The Solution

### Example 1: a silent but complete slip

Take three slips: (roll 3, rating 2, no comment), (no roll, rating 5, "good") and (roll 4, no rating, "ok"). The first has both needed parts and stays. The second misses the roll and the third misses the rating, so both go.

**Why this example?** the only slip that survives is the one without a comment.

### Brute force

Check the two parts of every slip by hand and collect the good slip numbers. It works in one pass; with a DataFrame one method says the same thing.

### Optimal

`dropna` removes rows that have missing values. With `subset=["roll", "rating"]` it looks only at these columns, and by default one blank among them is enough to remove the row. It returns a new frame, keeps the order of the rows, and also works on a frame with no rows.

## Writing The Solution

Read the input, call `usable_slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: calling `dropna()` with no subset, which drops silent students; or adding `how="all"`, which keeps slips that miss just one needed part.

**Name the columns you really need in `subset`.**
