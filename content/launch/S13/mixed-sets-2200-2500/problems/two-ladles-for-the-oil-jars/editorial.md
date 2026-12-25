## Problem

**Split the jars into two parts so that the smaller of the two gcds is as large as possible.**

```text
Input         Output
4             6
12 35 18 70
```

The first jar holds 12, so its ladle is 1, 2, 3, 4, 6 or 12. With 12 the jars 35, 18 and 70 are forced away, gcd 1. With 6 only 35 and 70 are, gcd 35, and min(6, 35) = 6.

## Understand The Problem

- The largest right ladle of a caravan is the gcd of its jars.
- If one ladle g divides all jars, any split gives at least g.
- Values go up to 10^12.

> **Note:** The two caravans are alike, so jar 1 can be put in the first one.

## Coming Up With The Solution

### Example 1: part of a power

Jars 16, 4, 27, 81. For g = 4 the jars 27 and 81 lack the factors of 2, and their gcd is 27, so we get 4. For g = 8 also jar 4 is forced away, and the gcd drops to 1.

**Why this example?** The full power 16 is a bad choice here, so all exponents matter.

### Brute force

There are 2^(n-1) splits. Trying only the divisors of jar 1 and reading all jars for each is still 6720 · 60000 steps.

### Optimal

Fix g, a divisor of a_1. Jars that g does not divide must go away. The others may stay, because they only help. For g = p^t · q^u · ... a jar is forced away if it has fewer than t factors p, or fewer than u factors q, and so on. The gcd of a union is the gcd of the gcds. So for each prime p of a_1 sort the jars by their number of factors p and take running gcds. Build the divisors prime by prime and merge.

## Writing The Solution

Read the input, call `bestLadles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-ladles-for-the-oil-jars-run]]

The time complexity is O(sqrt(a_1) + n · w · log + D · w · log), w primes and D divisors of a_1 and the extra space is O(n + D).

Common mistake: forgetting the case in which no jar is forced away. Then the gcd of all jars is the answer of this case.

**When one choice forces the rest, describe the forced set by few ready pieces.**
