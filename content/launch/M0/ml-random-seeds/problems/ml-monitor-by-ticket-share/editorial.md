## Problem

**For each random number, find the child whose stretch of tickets holds the place it leads to.**

```text
Input                 Output
2                     0 0 2 2
3 4                   1 2 1
3 0 1
0.0 0.5 0.75 0.9375
3 3
0 2 6
0.0 0.25 0.125
```

The stretches of case 1 are 0 to 3 for child 0, nothing for child 1 and 3 to 4 for child 2. The places 0 and 2 lie in the first one, the places 3 and 3.75 in the last one.

## Understand The Problem

- The number `u` is a part of the whole row, so it is multiplied by the total number of tickets.
- A stretch holds its first place and not its last one, so no place has two owners.
- A child without tickets begins and ends at the same place, and nothing fits in between.

> **Note:** Numbers that say how strongly each choice should count are called weights. Here the tickets are the weights, and they need not add up to 1.

## Coming Up With The Solution

### Example 1: a small class

Tickets 2, 0, 3, 3 end at 2, 2, 5, 8. For `u` = 0.25 the place is 2. The first end greater than 2 is 5, so child 2 is the monitor. For `u` = 0.75 the place is 6 and the first greater end is 8: child 3.

**Why this example?** The place 2 is a border and a child without tickets sits right on it.

### Brute force

Write out one entry for each ticket and read the entry at the place. With 40,000 children and up to 10,000 tickets each, that list could have 400 million entries. Adding up from the first child again for every day needs no list, but 40,000 days times 40,000 children is far too many steps.

### Optimal

Only the ends of the stretches matter, and a running sum gives them all. They never go down, so a sorted search finds the first end greater than the place in a few steps. "Strictly greater" settles both special cases: a place on a border moves on to the next stretch, and an empty stretch is jumped over.

## Writing The Solution

Read the input, call `pick_monitors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m log n) and the extra space is O(n).

Common mistake: Searching for the first end that is greater or equal. Then a place on a border goes to the child before it, and `u` = 0 can pick a child with no ticket.

**Add up the tickets, go to the place, and take the first end beyond it.**
