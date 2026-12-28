## Problem

**For every farm find the nearest point of a canal with two ends, and add up the distances.**

```text
Input                 Output
1                     5.236068
3                     2.000000 1.000000
0.00 0.00 4.00 2.00   4.000000 2.000000
1.00 3.00             0.000000 0.000000
6.00 2.00
-1.00 0.00
```

The three ditches have lengths 2.236068, 2 and 1, together 5.236068.

## Understand The Problem

- The meeting point may be an end of the canal, but never lies beyond one.
- The points come out in the order of the farms.
- `a` equal to `b` is allowed and means one single point.

> **Note:** The place along the canal has no unit. It is 0 at `a`, 0.5 in the middle and 1 at `b`, however long the canal is.

## Coming Up With The Solution

### Example 1: a flat canal

The canal goes from (1, 0) to (5, 0) and a farm lies at (2, 3). Seen from `a` the farm is (1, 3) and the way is (4, 0). The dot product is 4 and the squared length is 16, so the place is 0.25. The point is (2, 0) and the ditch is 3 long.

**Why this example?** On a flat canal you can see that the answer must be straight below the farm.

### Brute force

Search the canal for each farm by halving it 100 times. It works, but with 20,000 farms a plain Python loop makes 2 million slow steps.

### Optimal

The shortest ditch meets a long line at a right angle, so what is left of the farm after the walk along the canal has dot product 0 with the way. This gives the place in one division. Beyond an end the ditch gets longer with every step away from the canal, so the end itself is best: hold the place between 0 and 1. NumPy does all farms at once.

## Writing The Solution

Read the input, call `shortest_ditches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Leaving out the hold between 0 and 1. The points then lie on the line of the canal, but where no water flows.

**One dot product says how far to walk, and the ends say when to stop.**
