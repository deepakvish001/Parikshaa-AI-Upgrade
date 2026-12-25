## Problem

**Choose shows to get the most joy, with a walking time between the two stages.**

```text
Input       Output
4 5         16
1 0 10 6
2 12 20 5
1 10 18 4
1 20 30 6
```

The three stage 1 shows fit one after another and give 16. Going to stage 2 after the first show is not possible, because the walk takes 5 minutes and only 2 are free.

## Understand The Problem

- A show on the same stage may start at the very minute the last one ends.
- A change of stage needs a gap of at least `w` minutes.
- Shows may overlap each other in the input; Kabir picks only some.

> **Note:** The walk matters only between two shows that are next to each other in the plan.

## Coming Up With The Solution

### Example 1: a tempting show across the field

Stage 1 has a show from 0 to 5 with joy 4 and one from 6 to 9 with joy 3. Stage 2 has one from 7 to 9 with joy 5, and `w = 2`. After the first show Kabir can stay for 3, total 7, or walk and be there by 7, total 9. He walks.

**Why this example?** It shows that the best plan must compare both stages for the same start time.

### Brute force

Try every set of shows and check it. With 40000 shows the number of sets is far beyond any computer.

### Optimal

Sort the shows by end minute. The best plan ending with a show is its joy plus the best plan that ends early enough before it: by its start on the same stage, or by its start minus `w` on the other one. Keep, for each stage, the end minutes in order and next to each the best total seen up to it. Binary search both lists, add the joy, and append the result to the show's own stage.

## Writing The Solution

Read the input, call `bestJoy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stage-music-fest-most-joy-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: keeping one list for both stages, or taking the walk for a show on the same stage.

**One list per kind of ending keeps the search simple.**
