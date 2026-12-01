## Problem

**For each number `n` from 0 to 10^18, print how many digits it has, using a recursive function `digitCount(n)`. The number 0 has 1 digit.**

```text
Input    Output
3        4
2026     1
0        2
50
```

2026 has four digits, 50 has two, and 0 is written as one digit, `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "How many digits does 0 have?" is the question that decides the base case here.

Let's break the statement into its **key parts**:

- We get `t` **numbers**, one per line.
- For each, we print **one count**: how many digits the number has when written normally.
- **0 has 1 digit.** This is important: the answer is never 0.
- We must use **recursion**: the count for `n` comes from the count for a shorter number.

Before any logic, let's write the shape of the code:

```cpp
int digitCount(long long n) {
    // base case: a one-digit number
    // recursive case: cut off the last digit and count the rest
}
```

The input is a 64-bit number, but the answer is small (at most 19), so it can be an `int`.

### Questions about the input

- Can `n` be 0? **Yes.** The answer is 1.
- How big can `n` be? **10^18**, which has 19 digits. It needs `long long` / `long` / `BigInt`.
- Can a number have leading zeros, like `007`? **No.**
- How deep is the recursion? One call per digit, so **at most 19**.

### Questions about the output

- One count per line.
- Every answer is between 1 and 19.

> **Note:** Writing down the range of the answer (1 to 19) is a quick check. If your code can ever print 0 or 20, something is wrong.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7    ->  1
```

**Why this example?** It is the simplest case: a single digit, which is the base case.

```text
2026 ->  4
```

**Why this example?** It has a 0 in the middle. Our method must count that 0 as a digit, and not stop early.

```text
0    ->  1
```

**Why this example?** It is the edge case. If the base case is "`n == 0` has no digits", this prints 0.

We will use 2026 for our hand run.

Some observations:

- `n % 10` is the last digit and `n / 10` is the number without it. For 2026: last digit 6, rest 202.
- If `n` has at least 2 digits, `n / 10` has **exactly one digit less**.
- If `n` is below 10, it has exactly 1 digit, and this includes 0.

### Brute force

The quickest way is to turn the number into text and count the characters:

```python
answer = len(str(n))
```

This is correct, and it handles 0 well, because `str(0)` is `"0"`. But it hides the idea we want to practise, cutting off digits with `/ 10`, which you will need for digit sums, reversing and many more problems.

### Optimal

Let's use the **leap of faith**. Suppose `digitCount(n / 10)` already counts the digits of the number without its last digit. Then `n` has one more:

```python
def digit_count(n):
    if n < 10:
        return 1
    rest = digit_count(n // 10)
    return rest + 1
```

The **base case** is `n < 10`: one digit, and it covers 0 as well. The **recursive case** trusts the call on `n / 10`, which has one digit less, and adds 1 for the digit we cut off.

Let's run it by hand on 2026, starting from the first call:

```text
digitCount(2026) waits for digitCount(202)    returns 3 + 1 = 4
  digitCount(202) waits for digitCount(20)    returns 2 + 1 = 3
    digitCount(20) waits for digitCount(2)    returns 1 + 1 = 2
      digitCount(2): below 10, base case      returns 1
```

- `digitCount(2026)` cuts off the 6 and asks about 202.
- `digitCount(202)` cuts off the 2 and asks about 20.
- `digitCount(20)` cuts off the 0 and asks about 2.
- `digitCount(2)` is the base case: 1.
- Back up: 20 has 2 digits, 202 has 3, 2026 has 4.

> **Note:** The middle 0 of 2026 is counted like any other digit: the frame for 20 adds 1 for it. The value of a digit does not matter, only that it was cut off.

A wrong turn worth seeing: many people write the base case as `if n == 0: return 0`, "an empty number has no digits". For 2026 this works: 2026, 202, 20, 2, 0, and the 0 returns 0, so the total is 4. But for the input 0 itself it prints 0. **Lesson: a base case must give the right answer for the problem's smallest real input, not only work as a stopping point for bigger ones.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case cover 0? Yes, `0 < 10`.
- Does every call make `n` smaller? Yes, `n / 10 < n` when `n ≥ 10`.
- Is `n` 64-bit? Yes, and `BigInt` in JavaScript.
- Is every answer between 1 and 19? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in choosing `n < 10` as the base case.

## Testing / Reflection

Let's watch the code on the first sample: 2026 down to 2 and back up, then 0, then 50.

[[visual:digit-count-dry-run]]

### What is the time complexity?

One call per digit, so `O(d)` for a number with `d` digits, at most 19. For all numbers the time complexity is `O(t · d)`.

### What is the space complexity?

The stack holds at most 19 frames, so `O(d)`.

### Interesting observations

- Dividing by 10 removes one digit. It is the decimal cousin of halving in the power-of-two problem.
- The same recursion with `n % 10` added instead of 1 gives the digit sum from the lesson.
- The depth is the number of digits, so this recursion is always shallow.

### Common mistakes

- Base case `n == 0` returning 0: the input 0 prints 0.
- Base case `n == 0` returning 1: every other number gets one digit too many.
- Reading 10^18 into a 32-bit `int`.
- Using `n <= 10` as the base case: 10 then counts as one digit.

### Edge cases our tests check

0, single digits, numbers around 10 and 100, a power of ten and the number just below it, zeros inside a number (505), the largest 18-digit number, and 10^18 itself.

### Interview follow-ups

- "Count only the even digits." Add `1` only when `n % 10` is even, and be careful with the base case.
- "Count digits in base 2." Replace 10 by 2: that is the number of bits.

**Reflection links a new idea to an old one: the digit loop `while n >= 10: n //= 10` and this recursion cut the same digits; the recursion just counts them on the way back up.**
