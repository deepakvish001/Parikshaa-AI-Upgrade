## Problem

**Find the best total of height difference minus fee over a trip with rides of at most k stations.**

```text
Input       Output
5 2         3
5 1 6 4 9
0 6 2 6 1
```

The best scores at the five stations are 0, -2, 1, -3 and 3. Station 4 is a bad stop because its fee is large, and the trip skips it.

## Understand The Problem

- A trip is a list of stations that starts at 1, ends at n, and moves at most k at a time.
- Each ride gains the height difference and costs the fee of the station where it ends.
- The fee of station 1 is never paid.

> **Note:** The gain depends on both ends of the ride, so one plain window maximum of the scores is not enough.

## Coming Up With The Solution

### Example 1: two candidates, two formulas

Suppose two earlier stations have score 10 at height 2 and score 4 at height 20, and the new station has height 15. The first gives 10 + 13 = 23. The second gives 4 + 5 = 9. With the keys score + height (12 and 24) and score − height (8 and -16), the maximum of 24 − 15 = 9 and 8 + 15 = 23 is 23.

**Why this example?** It shows that taking the maximum of both formulas is safe: the wrong sign is always smaller than the true value.

### Brute force

For each station try all k earlier ones. With n = 50000 and k near n this is more than a billion steps.

### Optimal

Since we maximise, |h[j] − h[i]| equals the larger of h[j] − h[i] and h[i] − h[j]. So best[j] is the larger of max(best[i] − h[i]) + h[j] and max(best[i] + h[i]) − h[j], minus f[j]. Both maximums run over the last k stations. A monotonic deque keeps each of them in constant amortised time.

## Writing The Solution

Read the input, call `scenicScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:scenic-ropeway-rides-with-boar-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the station with the best score in the window and riding only from it. A lower score at a very different height can win.

**An absolute value inside a maximum is just two expressions, so use two windows.**
