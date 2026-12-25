## Problem

**Find the probability that a random roll number of L..R is divisible by exactly one of a and b.**

```text
Input      Output
1 12 2 3   1 2
```

From 1 to 12, water duty goes to 2, 4, 6, 8, 10, 12 and gate duty to 3, 6, 9, 12. Rolls 6 and 12 are in both lists, so 2, 3, 4, 8, 9, 10 remain: 6 of 12, which is 1/2.

## Understand The Problem

- All roll numbers of the block are equally likely, so count the good ones and divide by `R - L + 1`.
- "Exactly one" means water or gate, but not both.
- The range does not have to start at 1.

> **Note:** The number of multiples of a from 1 to m is m divided by a, with the remainder dropped.

## Coming Up With The Solution

### Example 1: rolls 5 to 20

Take a = 4 and b = 6. Water duty in 5..20 goes to 8, 12, 16, 20 and gate duty to 6, 12, 18. Roll 12 has both. So 3 + 2 = 5 students have exactly one, out of 16.

**Why this example?** The lcm of 4 and 6 is 12, not 24, so this case catches the use of the product.

### Brute force

Try every roll number. The block can have 10^12 rolls, far too slow.

### Optimal

Up to m, water counts m/a students and gate counts m/b. A student with both duties is divisible by the lcm L2 = a / gcd(a, b) · b, and there are m/L2 of them. Such a student is inside both counts but wanted in neither, so subtract twice: f(m) = m/a + m/b − 2·(m/L2). The range L..R is f(R) − f(L − 1). Divide by R − L + 1 and reduce by the gcd. L2 can reach 10^12, so use 64 bits.

## Writing The Solution

Read the input, call `oneDuty`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-exactly-one-hostel-duty-run]]

The time complexity is O(log min(a, b)) and the extra space is O(1).

Common mistake: subtracting the overlap only once, which counts "at least one" instead of "exactly one".

**"Or" removes the overlap once; "exactly one" removes it twice.**
