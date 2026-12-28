## Problem

**Pick a brake for every judge pile without looking at that pile, and compare the honest score with the easy one.**

```text
Input    Output
1        1 4 4
3 3 2    12.000000 1 10.000000
1 4
0 1 1
-2 6 2
0 1 2
```

The judges miss by 4, 31.36 and 0.64 in total, so the honest score is 12. The easy way claims 10.

## Understand The Problem

- Each judge pile may end with its own brake. The score belongs to the method, not to one brake.
- Both errors divide by days, so a large pile counts more than a small one.
- The choice rule takes the largest brake among nearly equal errors.

> **Note:** The easy score is the lowest of many tries, so it is often a little lucky. The honest score has no such help, but on a small list it can fall on either side.

## Coming Up With The Solution

### Example 1: judge 0 of a small list

Three days, one a pile: x is 1, 2, 1, y is 2, 6, 1, the brakes are 0 and 5. For judge 0 learn from day 2 and test day 1: slopes 1 and 1/6, misses 16 and 32.11. Learn from day 1 and test day 2: slopes 3 and 1.33, misses 4 and 0.11. The sums are 20 and 32.22, so brake 0 is picked. Days 1 and 2 give the slope 13 / 5 = 2.6, and day 0 misses by 0.6, which is 0.36.

**Why this example?** One judge shows all three steps.

### Brute force

Learn every slope from the days again. With 50 piles, 100 brakes and 40,000 days that is about 10 billion steps.

### Optimal

Per pile keep the sums of x·x, x·y and y·y. A slope without piles o and v needs the full sums minus two entries. The misses of pile v are Σy² − 2w·Σxy + w²·Σx², again only sums. So build one array of shape (o, v, brake), set the places with v = o to 0, add over v and divide. The same formula with one pile left out gives the judge's misses and the easy errors.

## Writing The Solution

Read the input, call `honest_choice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m * k^2) and the extra space is O(m * k^2).

Common mistake: Leaving only v out in the inner test. Then the judge has already helped to choose.

**Whoever judges must not have helped to choose.**
