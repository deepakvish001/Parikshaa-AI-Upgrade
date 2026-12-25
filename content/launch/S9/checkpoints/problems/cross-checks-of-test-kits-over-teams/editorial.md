## Problem

**Add the square of the number of needed kits over all teams of k donors, modulo 10^9 + 7.**

```text
Input   Output
6 1     8
```

With teams of one donor the sum is just the squares for the ids 1 to 6: 0, 1, 1, 1, 1 and 4.

## Understand The Problem

- A kit is a prime, and a donor needs it when it divides the id.
- A team needs the union of its donors' kits.
- `c · c` is the number of ordered pairs of needed kits.

> **Note:** The average number of kits is not enough, because the square of an average is not the average of squares.

## Coming Up With The Solution

### Example 1: one pair of primes

Take 6 donors, teams of 2, and the kits 2 and 3. Donors without a multiple of 2 are 1, 3, 5. Without 3 they are 1, 2, 4, 5. Without both they are 1 and 5. All teams number 15, so teams needing both are 15 - 3 - 6 + 1 = 7.

**Why this example?** Donor 6 is in both lists, which is why the last term uses the multiples of 6.

### Brute force

Listing all teams and taking their primes is right but there are far too many teams.

### Optimal

Swap the sums. The answer is the number of pairs (team, ordered kit pair) with both kits needed. For one prime `p` with `a = n / p` multiples, the teams that need it are `C(n,k) - C(n-a,k)`. For two primes, remove teams missing `p` and teams missing `q`, then add back those missing both: `C(n,k) - C(n-a,k) - C(n-b,k) + C(n-a-b+c,k)` with `c = n / (pq)`. There are about 1229 primes, so all pairs are cheap. Factorials give each binomial at once.

## Writing The Solution

Read the input, call `totalChecks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cross-checks-of-test-kits-over-run]]

The time complexity is O(n + P^2), P = number of primes up to n and the extra space is O(n).

Common mistake: subtracting `a + b` donors without adding back the `c` shared multiples.

**A square of a count is a count of ordered pairs.**
