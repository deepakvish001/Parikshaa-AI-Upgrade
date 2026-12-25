## Problem

**Pack w kilos into k sacks within the limits so that one stone weight of g kilos divides them all, with g as large as possible.**

```text
Input       Output
60 3 7 30   20
            20 20 20
```

The load 60 splits into three sacks of 20, and 20 lies between 7 and 30. No larger g works, because three multiples of a larger divisor would add to more than 60.

## Understand The Problem

- `lo` and `hi` limit each sack, not the total.
- `g` must divide each sack weight exactly.
- Only `g` is judged for being largest; the weights may be any valid ones.

> **Note:** The sacks need not be different, and many lists can be right.

## Coming Up With The Solution

### Example 1: a load where the biggest divisor fails

Take w = 36, k = 3, lo = 10 and hi = 14. The divisor 18 is bigger than hi. The divisor 12 gives multipliers from 1 to 1, and three sacks of 12 make 36. So g = 12. With lo = 13 instead, 12 is too light and three sacks of 13 already exceed 36, so no packing exists.

**Why this example?** It shows that the lower limit can reject a divisor that looks fine.

### Brute force

Try each g from hi downwards and check with a table which totals k multiples of g can reach. It works for tiny numbers but not for a load of 10^12.

### Optimal

If g divides every sack, it divides their sum w. So only divisors of w are candidates, and they come in pairs up to the square root of w. For a divisor g, a sack is g times x, with x from ceil(lo/g) to hi//g. Sums of k such x cover every whole number from k times the smallest to k times the largest. So g works exactly when w/g is in that range. Then give each sack w/g divided by k, and one more to the first few sacks.

## Writing The Solution

Read the input, call `splitLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sack-loads-largest-common-weig-run]]

The time complexity is O(√w + k) and the extra space is O(k).

Common mistake: Checking only hi and forgetting that the smallest multiple must reach lo.

**A common divisor of the parts is a divisor of the whole.**
