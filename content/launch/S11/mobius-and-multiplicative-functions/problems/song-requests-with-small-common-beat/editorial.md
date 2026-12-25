## Problem

**For each request, count the songs whose code has gcd at most k with x.**

```text
Input   Output
6       1
1 6     1
1 4     1
3 6 3
3 9 1
2 6
3 4 5
```

The songs 6 and 4 give gcds 6 and 2 with the request 6, so with k = 3 only one song counts.

## Understand The Problem

- The playlist changes between requests.
- Equal codes are counted each time.
- The limit k differs from request to request.

> **Note:** A code up to 10^5 has at most 128 divisors.

## Coming Up With The Solution

### Example 1: a weight by hand

Take x = 6 and k = 2. The divisors are 1, 2, 3, 6. The weights are h(1) = 1, h(2) = mu(2) + mu(1) = 0, h(3) = mu(3) = -1, h(6) = mu(6) + mu(3) = 0. So the answer is count[1] - count[3], the songs not divisible by 3, which are exactly those with gcd 1 or 2.

**Why this example?** The weights turn a limit on the gcd into a few counters.

### Brute force

Take the gcd with all songs: about 6 · 10^8 gcd calls in the worst case.

### Optimal

The songs with gcd exactly g are the sum of mu(d/g) count[d] over d with g dividing d and d dividing x. Adding over g ≤ k and swapping the sums, divisor d gets the weight h(d, k), the sum of mu(d/g) over divisors g ≤ k of d. It depends only on d and k, so store prefix sums over the sorted divisors of every d. Each request then needs one binary search per divisor of x.

## Writing The Solution

Read the input, call `mixCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:song-requests-with-small-commo-run]]

The time complexity is O(V log V + q · 128 · log 128) and the extra space is O(V log V).

Common mistake: Keeping remembered answers after the playlist changes, or counting strictly below k.

**Swap the sums and let the limit live in a weight you can precompute.**
