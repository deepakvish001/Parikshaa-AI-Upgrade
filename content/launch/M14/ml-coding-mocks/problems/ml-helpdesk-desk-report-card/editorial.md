## Problem

**For each desk give precision, recall and F1, and then the average F1 over the desks that appear at all.**

```text
Input         Output
1             1.000000 0.666667 0.800000
6 4           0.500000 1.000000 0.666667
0 0 0 1 1 2   0.000000 0.000000 0.000000
0 0 1 1 1 1   0.000000 0.000000 0.000000
              0.488889
```

Desk 0 got two messages, both rightly, out of its three: precision 1, recall 0.666667, F1 0.8. Desk 1 got four messages but only two were its own. Desk 2 lost its one message. The three F1 values average to 0.488889.

## Understand The Problem

- Each row belongs to one desk, in rising number.
- A zero bottom gives 0, never an error and never `nan`.
- Desks that appear nowhere have a row but no place in the average.

> **Note:** Many libraries warn or differ on empty classes, so an interviewer listens for whether you ask about them before you write.

## Coming Up With The Solution

### Example 1: a tiny shop inbox

Real desks are 0, 1, 1 and chosen desks are 0, 0, 1. Desk 0 was chosen twice and one was right: P 0.5, R 1, F 2/3. Desk 1 was chosen once, rightly, out of two: P 1, R 0.5, F 2/3. The macro F1 is 0.666667.

**Why this example?** Precision and recall swap places between the two desks, so a mix-up of rows and columns shows at once.

### Brute force

Walk over every message again for each desk. With 50 desks and 100,000 messages that is 5 million steps in a Python loop.

### Optimal

Three counts are enough. Count each number in the chosen list, count each number in the real list, and count each number among the messages where the lists agree. Force every count to have `k` places, or the last desks go missing. Then divide with a guard. F1 written with counts needs only one guard, because it never divides by P + R.

## Writing The Solution

Read the input, call `desk_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: Averaging over all `k` desks, or only over the desks in the true labels. The first punishes the program for empty desks, the second forgives a needless choice.

**Count first, guard each division, and say aloud which classes enter the average.**
