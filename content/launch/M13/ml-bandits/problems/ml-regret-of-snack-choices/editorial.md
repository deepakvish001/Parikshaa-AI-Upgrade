## Problem

**Add up how far each picked snack's average lies below the best average, and also give that sum per plate.**

```text
Input                 Output
1                     5.000000 8.000000 8.000000 8.000000
3 4                   5.000000 4.000000 2.666667 2.000000
6.00 9.00 4.00
2 0 1 1
4.00 6.00 9.00 9.00
```

The best average is 9. Averages 4 and 6 lose 5 and 3, and the last two picks lose nothing, so the total is 5, 8, 8, 8. Dividing by 1, 2, 3, 4 gives 5, 4, 2.666667, 2.

## Understand The Problem

- `means` are the true averages. `rewards` are single plates and hold luck.
- The best snack is taken from all `k` snacks, not only the ones in the log.
- Plates are counted from 1 when you divide.

> **Note:** A total that keeps climbing in a straight line means the player never learned. A total that flattens means the picks became good.

## Coming Up With The Solution

### Example 1: one unlucky plate

Averages 20 and 14, picks 0, 1, 0, plates 11, 25, 20. The gaps are 0, 6, 0, so the totals are 0, 6, 6 and per plate 0, 3, 2. The plate of 11 was bad luck, and the plate of 25 was a poor choice that got lucky.

**Why this example?** The points and the regret disagree here, so using the points would give the wrong grade.

### Brute force

For each plate, search the best average again and add all earlier gaps from the start. For 20,000 plates and 1,000 snacks that is over 200 million steps.

### Optimal

The best average does not change, so find it once. Index `means` with the whole array `picks` to get the average of every pick, subtract, and take a running sum. Divide by 1, 2, 3 and so on.

## Writing The Solution

Read the input, call `regret_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + n) and the extra space is O(n).

Common mistake: Comparing with the best plate seen in the log. One lucky plate then makes every choice look bad.

**Regret compares averages, so luck has no place in it.**
