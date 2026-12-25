## Problem

**Count the splits into teams of three whose gaps add up to at most `limit`.**

```text
Input         Output
6 6           1
1 6 2 7 3 8
```

The heights form two tight blocks, 1 to 3 and 6 to 8. Any team that takes dancers from both blocks has a gap of at least 3, and then the other mixed team pushes the total above 6.

## Understand The Problem

- The gap of a team depends only on its shortest and tallest dancer.
- Sorted by height, the shortest joins first and the tallest last.
- Dancers with equal heights still give different splits.

> **Note:** You never need to remember which heights started the open teams.

## Coming Up With The Solution

### Example 1: four steps of height

Heights 2, 3, 7. The dancer of height 2 opens a team. One step of 1 is paid by that one open team. Dancer 3 joins it. The next step of 4 is paid once. Dancer 7 completes it. The total is 5, which is 7 minus 2.

**Why this example?** The gap is collected step by step, so the start of a team need not be stored.

### Brute force

Choosing partners for one dancer after another visits every split. For 60 dancers that is more than 10^50.

### Optimal

Sort the heights. The state is the number of open teams with one dancer, with two dancers, and the gap used. Before the next dancer, add `(one + two) · step`. The dancer either opens a team, joins one of the `one` teams, or completes one of the `two` teams. A state that cannot be completed by the dancers left is dropped.

## Writing The Solution

Read the input, call `countTrios`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dance-trios-total-height-gap-run]]

The time complexity is O(n³ · limit) and the extra space is O(n² · limit).

Common mistake: forgetting to multiply by the number of teams that can be joined. Those teams hold different people.

**A sum of max minus min becomes a sum over neighbouring steps times the number of open groups.**
