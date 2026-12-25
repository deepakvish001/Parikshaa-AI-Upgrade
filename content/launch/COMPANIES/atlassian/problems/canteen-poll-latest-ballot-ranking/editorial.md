## Problem

**Rank the dishes after all ballots, with ties going to the dish that reached its numbers first.**

```text
Input   Output
3 3     3 2 1
5 1 1
6 1 3
5 1 2
```

Student 5 moves a first place from dish 1 to dish 2 at ballot 3. Dish 3 had its first place since ballot 2, so it is ahead of dish 2.

## Understand The Problem

- Only the latest ballot of each student is alive.
- Places are compared one kind after another, they are never turned into points.
- The time of a dish moves only when one of its three numbers changes.

> **Note:** One ballot touches at most 6 dishes, so each step is tiny.

## Coming Up With The Solution

### Example 1: a vote that moves and comes back

Student 1 votes for dish 2, then for dish 3, then for dish 2 again. Dish 2 ends with one first place, reached at ballot 3, not ballot 1, because it dropped to zero in between. Dish 3 is at zero since ballot 3. Dish 1 is at zero since the start, so the order is 2, 1, 3.

**Why this example?** It shows that the time belongs to the present numbers, and that returning to an old number is still a change.

### Brute force

Count the whole table again after every ballot. With 20000 ballots that is hundreds of millions of steps.

### Optimal

Keep each student's current ballot in a map. For a new ballot, save the triples of the dishes in the old and new choice, subtract the old one, add the new one, and set the time of each dish whose triple differs. At the end sort by the three counts, then time, then number.

## Writing The Solution

Read the input, call `rankDishes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-poll-latest-ballot-ran-run]]

The time complexity is O(n + m log m) and the extra space is O(n + m).

Common mistake: updating the time while you remove the old ballot, so a dish that loses and regains the same place looks changed.

**Apply the whole change first, then ask what really changed.**
