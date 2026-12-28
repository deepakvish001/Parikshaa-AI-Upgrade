## Problem

**Play a training day in which sheds join and go dark, so that every row is used exactly once with the same pull.**

```text
Input           Output
1               3
5 1 2 2 3 0.3   1.932750
1 1             4 1
1 2
1 3
1 4
1 5
1 0 1
2 1 0
1 1 1
```

Row 3 is dealt to shed 1 in step 2 and lost with it; it comes first in step 3, together with row 4, so the day needs three steps.

## Understand The Problem

- A shed that goes dark in a step has already taken its share of the cards.
- Returned rows are older than all waiting rows, so the queue stays sorted.
- The update divides by `G`, also in a thin step.

> **Note:** With division by the number of arrived rows, a lone row in a thin step would move the weights as much as a full hand. Rows near a power cut would then count more.

## Coming Up With The Solution

### Example 1: seven rows, three sheds, G = 5

Sheds 0, 1, 2 get rows 0 and 3, rows 1 and 4, row 2. Shed 0 goes dark, so rows 1, 4 and 2 arrive. The queue is now 0, 3, 5, 6. In the next step shed 1 gets rows 0 and 5, shed 2 gets 3 and 6.

**Why this example?** It shows that the lost rows are not neighbours and still come back in order.

### Brute force

Keep the queue as one list, cut its head off and sort it again after every loss. With 20,000 rows and small steps this copies the whole list thousands of times.

### Optimal

Hold two things: the few returned rows, and a pointer to the first untouched row. A hand is the returned rows plus the next fresh ones. The shed of position `i` is the present shed number `i mod P`. A mask of the sheds still there splits the hand into arrived and returned, and one matrix product gives the sum of the pulls.

## Writing The Solution

Read the input, call `day_with_dark_sheds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d + steps * S) and the extra space is O(n).

Common mistake: Removing the leaving sheds before the deal. Nobody knew that they would go.

**Plan with who is present, count only what arrives, return the rest.**
