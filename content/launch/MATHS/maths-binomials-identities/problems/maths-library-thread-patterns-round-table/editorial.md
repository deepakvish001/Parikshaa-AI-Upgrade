## Problem

**Count non-crossing pairings of 2n chairs, where turning the table gives the same pattern.**

```text
Input   Output
2       2
3 2     1
```

For n = 3 the 5 ways form 2 patterns: three that are turns of each other and two that are turns of each other.

## Understand The Problem

- Threads never cross, and every chair is used once.
- Turns make ways equal; mirrors do not.
- Answers are taken modulo 1000000007.

> **Note:** The plain count without turning is the Catalan number.

## Coming Up With The Solution

### Example 1: eight chairs

Take n = 4. The turns have orders 1, 2, 4, 8. Order 1 keeps Catalan = 14. Order 2 keeps C(4, 2) = 6. Order 4 divides 4, so C(2, 1) = 2, with φ(4) = 2 turns. Order 8 does not divide 4: 0. Total 14 + 6 + 4 = 24, over 8, gives 3.

**Why this example?** It passes through every branch of the rule except odd n.

### Brute force

Build all Catalan(n) ways and compare their turns. Catalan(n) grows about like 4^n, so only tiny n work.

### Optimal

Burnside: the answer is the mean number of ways fixed by the 2n turns. A turn of order d fixes a picture that repeats d times. For d = 2 one diameter may sit in the middle, giving C(n, n//2). For d ≥ 3 the threads come in d equal blocks, needing d | n and giving C(2n/d, n/d). Sum φ(d) times the fixed count over d | 2n.

## Writing The Solution

Read the input, call `threadPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-thread-patterns-run]]

The time complexity is O(N + t · (√N + τ(2N))), N is the largest n and the extra space is O(N).

Common mistake: treating the half turn like the other turns and losing the diameter case.

**Count what each turn keeps, weigh by φ, and average.**
