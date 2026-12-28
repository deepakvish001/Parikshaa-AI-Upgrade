## Problem

**Judge a model's boxes by score, one real pothole once, and turn the verdicts into one number.**

```text
Input             Output
1                 0.833333 2 1 1
3 4 0.5
1 0 0 4 4 0
1 10 0 14 4 0
1 20 0 24 4 1
1 0.9 0 0 4 4
1 0.6 10 0 14 4
1 0.7 30 0 34 4
1 0.8 20 0 24 4
```

The skipped guess is not in the count, so the last right guess stands at place 3 and not at 4: its precision is 2/3.

## Understand The Problem

- The order is over all photos together.
- An overlap equal to `line` is enough.
- A pothole nobody finds adds nothing, but it is still in $R$.

> **Note:** The largest later precision removes the small teeth of the curve. If a longer list is cleaner, a user would take the longer list.

## Coming Up With The Solution

### Example 1: four guesses, three potholes

The verdicts are wrong, right, right, wrong. The precisions are 0, 1/2, 2/3, 1/2. Both right guesses bring 2/3, because 2/3 comes at place 3. The number is (2/3 + 2/3) / 3 = 0.444.

**Why this example?** The first right guess brings more than its own 1/2.

### Brute force

Every guess against every real pothole, and for each right guess all later precisions again. 15,000 guesses and 3000 potholes are 45 million overlaps in plain loops.

### Optimal

The best pothole of a guess does not depend on earlier guesses, because found ones are looked at too. So one table of overlaps for each photo finds them all. Then walk once by falling score, with a flag for each pothole. A running sum gives the precisions, a running maximum from the end the largest later one.

## Writing The Solution

Read the input, call `finder_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g * b + g log g), where b is the most real potholes in one photo and the extra space is O(g + largest table of one photo).

Common mistake: Counting a skipped guess as a place: every later precision becomes too small.

**Match by overlap, judge by score, and average what is left.**
