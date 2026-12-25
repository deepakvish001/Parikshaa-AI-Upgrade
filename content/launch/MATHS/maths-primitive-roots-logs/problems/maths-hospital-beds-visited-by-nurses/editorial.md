## Problem

**Count the beds lying on at least one of up to 18 multiplicative rounds modulo a prime.**

```text
Input   Output
13 2    6
3 1
5 2
```

Modulo 13 the first round is 1, 3, 9 and the second is 2, 10, 11, 3, so together there are 6 beds.

## Understand The Problem

- Each nurse walks `b, b·a, b·a²` and so on, modulo `p`.
- Rounds may overlap partly, fully or not at all.
- A bed counts once, however many nurses reach it.

> **Note:** A round can have almost 10^9 beds, so nobody can walk it.

## Coming Up With The Solution

### Example 1: two rounds on the modulus 7

Take p = 7 with primitive root 3. The step 2 has order 3, so d = 6 / 3 = 2. Starting at 1 gives the even exponents: beds 1, 2, 4. The step 6 has order 2, so d = 3; starting at 3, which is 3^1, gives exponents 1 modulo 3: beds 3 and 4. The classes meet in exponent 4 modulo 6, so the count is 3 + 2 - 1 = 4.

**Why this example?** It shows that two rounds become two residue classes that may or may not meet.

### Brute force

Walk each round until it returns to its start. With p near 10^9 and 18 nurses that is about 10^10 steps.

### Optimal

All nonzero residues are powers of a primitive root g, and multiplying by a adds log a to the exponent. The set of multiples of log a modulo p - 1 is the multiples of d = (p-1)/ord(a). So a round is the class y = r modulo d, with r = log b taken modulo d. To get r, raise b to the power ord(a): it equals (g^ord)^r, a discrete log in a group of d elements, done by baby step giant step. The union of at most 18 classes is counted by inclusion and exclusion. Classes intersect in one class modulo the lcm, or not at all, and the lcm always divides p - 1, so the class holds (p-1)/lcm exponents. An empty branch is never extended.

## Writing The Solution

Read the input, call `bedsVisited`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hospital-beds-visited-by-run]]

The time complexity is O(m · sqrt(p) + 2^m · log p) and the extra space is O(sqrt(p)).

Common mistake: forgetting that two classes with a common factor in their moduli may not meet.

**In exponents, a multiplicative walk is just an arithmetic progression.**
