## Problem

**Count the pairs of repeating jobs that share at least one minute.**

```text
Input       Output
5           6
4 6 3 4 5
1 2 0 3 2
```

Of the 10 pairs, 4 have a gcd of periods that does not divide the difference of the starts, so 6 pairs collide.

## Understand The Problem

- A job runs forever, so a late start does not stop a meeting.
- Periods are at most 100, but there are up to 80000 jobs.
- The answer can be about 3.2 billion.

> **Note:** The exact minute of the first meeting is not asked, only whether one exists.

## Coming Up With The Solution

### Example 1: two periods with a common factor

Take a job with period 6 from minute 5 and one with period 4 from minute 1. The gcd is 2 and the difference is 4, which 2 divides. Indeed the minute 5 is in both: 1, 5, 9.

**Why this example?** It shows that the condition uses the gcd, not either period.

### Brute force

Check every pair by stepping through one job's run times. With 80000 jobs that is over 3 billion pairs, too slow.

### Optimal

The times of job i are the numbers `x ≡ a[i] (mod p[i])`. Two such conditions have a common solution exactly when `a[i] ≡ a[j] (mod gcd(p[i], p[j]))`. So only `p` and `a mod p` matter. Count jobs in these buckets. For two different periods add up the buckets by remainder modulo the gcd and multiply the two counts for each remainder. For the same period, a bucket with `c` jobs gives `c(c-1)/2` pairs.

## Writing The Solution

Read the input, call `collidingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cron-jobs-that-ever-collide-run]]

The time complexity is O(n + P³) and the extra space is O(P²).

Common mistake: keeping the answer in 32 bits.

**Two repeating events meet when their starts agree modulo the gcd of their periods.**
