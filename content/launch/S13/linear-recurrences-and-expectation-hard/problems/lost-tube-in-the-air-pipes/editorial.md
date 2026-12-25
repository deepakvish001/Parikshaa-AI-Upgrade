## Problem

**Find the expected time of a random trip to the desk when each of 2000 stations has only two outlets.**

```text
Input       Output
2           332748123
2 2 1 0 1
4 1 1 0 1
```

The two equations e1 = 2 + e2/2 and e2 = 4 + e1/2 give 16/3.

## Understand The Problem

- The time depends on the station, not on the pipe.
- A tube can come back to a station many times.
- The answer is a fraction modulo the prime, so rounding methods do not help.

> **Note:** The equations are sparse: three unknowns in each. Elimination destroys this quickly.

## Coming Up With The Solution

### Example 1: one station, t = 3, staying with chance 2/3

The values are 3, 2, 4/3, ... with the rule s[m] = 2/3 · s[m-1]. So Q(z) = 1 - 2z/3 and N(z) = 3. The sum is 3 / (1/3) = 9.

**Why this example?** The infinite sum comes from one value and one rule, without any limit.

### Brute force

Gauss elimination on 2000 equations needs billions of steps, because the empty places fill up.

### Optimal

Let s[m] be the expected seconds at the place after m moves; the desk counts 0. All values up to 2n - 1 take O(n) each, going through the two outlets. The list obeys a linear rule of order at most n, because it comes from powers of one n × n matrix. Berlekamp-Massey finds the shortest rule from 2n values. With Q(z) = 1 - c1·z - c2·z² - ..., the product s · Q is a polynomial N of degree below the order. The sum of all s[m] is N(1) / Q(1).

## Writing The Solution

Read the input, call `expectedSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lost-tube-in-the-air-pipes-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: dividing the sum of the first values by Q(1). The early terms of the product s · Q must be cut with the rule.

**An infinite sum of a list with a linear rule is one division.**
