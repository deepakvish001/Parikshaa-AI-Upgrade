## Problem

**For each `n` (up to 10^9), print YES if the sum of the factorials of its digits equals `n`, else NO. Build it from three functions: `factorial(d)`, `digitFactorialSum(n)` and `isStrong(n)`.**

```text
Input          Output
3              YES
145            NO
7              YES
2
```

1! + 4! + 5! = 1 + 24 + 120 = 145, so YES. 7! = 5040, which is not 7, so NO. 2! = 2, so YES.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is about a single digit: "what is 0!?"

Let's break the statement into its **key parts**:

- We get `t` numbers, up to 2·10^4 of them.
- For each digit `d` of `n` we need **`d!`**, not `d`.
- We add these factorials and **compare the sum with `n` itself**.
- **`0! = 1`.** A zero digit adds 1, not 0.
- Three functions, each with one job. This is the chapter idea in its clearest form: one tool feeds the next.

Before any logic, let's write the shape of the code:

```cpp
long long factorial(int d) {
    // return d! for one digit d
}

long long digitFactorialSum(long long n) {
    // add factorial(d) for every digit d of n
}

bool isStrong(long long n) {
    // true if digitFactorialSum(n) == n
}
```

We know what goes in and comes out of each one, and the order of the calls: `isStrong` calls `digitFactorialSum`, which calls `factorial`.

### Questions about the input

- Can `n` be 1? **Yes.** 1! = 1, so 1 is strong.
- Can `n` contain the digit 0? **Yes.** 40585 does, and it is strong.
- How big can `n` be? **10^9.** It has at most 10 digits.
- How big can the sum be? **At most 10 × 9! = 3628800.** That fits easily in `int`, but we keep `long long` / `long` as a habit.

> **Note:** A quick bound saves time: the biggest factorial of a digit is 9! = 362880. Write it down once, and you know no overflow can happen.

### Questions about the output

- `YES` or `NO` in capitals, one per line.
- Every number gets an answer.

## Coming Up With The Solution

Let's look at some examples first.

```text
145  ->  YES
```

**Why this example?** It is the classic strong number, and it has three different digits. It is the example for our hand run.

```text
40585  ->  YES
```

**Why this example?** It has a 0 digit. With 0! = 1 the sum is 24 + 1 + 120 + 40320 + 120 = 40585. If 0! were 0, the sum would be one short and we would print NO.

```text
7  ->  NO
```

**Why this example?** A one-digit number. 7! = 5040, not 7. Code that adds the digits themselves instead of their factorials says YES here.

Some observations:

- The digits can be taken from the right with `n % 10` and `n / 10`, the same loop as a digit sum.
- Only the ten values 0! to 9! are ever needed.
- The number must be compared with the sum **before** the digit loop destroys it, or inside a function that got its own copy.

### Brute force

The most direct idea in Python: read the number as text, and use the library factorial on each character.

```python
import math

def is_strong(s):
    return sum(math.factorial(int(c)) for c in s) == int(s)
```

This is correct. But it hides both tools we want to practise, and C++ has no `math.factorial` to call.

### Optimal

We write each tool ourselves. First the factorial of one digit. The loop starts at 2, so for 0 and 1 it does not run and `result` stays 1:

```python
def factorial(d):
    result = 1
    for k in range(2, d + 1):
        result *= k
    return result
```

Then the digit loop, which calls `factorial` for each digit:

```python
def digit_factorial_sum(n):
    total = 0
    while n > 0:
        d = n % 10
        total += factorial(d)
        n //= 10
    return total


def is_strong(n):
    return digit_factorial_sum(n) == n
```

Let's run it by hand on `145`, starting with `total = 0`:

- `d = 145 % 10 = 5`: `factorial(5) = 120`, `total = 120`, `n = 14`.
- `d = 14 % 10 = 4`: `factorial(4) = 24`, `total = 144`, `n = 1`.
- `d = 1 % 10 = 1`: `factorial(1) = 1`, `total = 145`, `n = 0`.
- The loop ends. `is_strong` compares `145 == 145`: true. We print `YES`.

> **Note:** Inside `digit_factorial_sum`, the local `n` becomes 0. But `is_strong` still has its own `n = 145`, because the function got a copy. That is why the comparison sits in `is_strong`, not at the end of the digit loop.

A wrong turn worth seeing: a common first version puts the digit loop and the comparison in one function and writes `return total == n` at the end. By then `n` is 0, so the answer is always NO. **Lesson: a loop that eats a number changes it. Save the original, or let a separate function do the eating.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `factorial(0)` return 1? Yes: the loop starts at 2.
- Do we add `factorial(d)`, not `d`? Yes.
- Is the comparison made with the original `n`? Yes, in `isStrong`.
- Do we print one line per number? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every digit and its factorial, and each answer.

[[visual:strong-number-helpers-dry-run]]

### What is the time complexity?

A number has at most 10 digits, and each `factorial(d)` does at most 8 multiplications. So each number is `O(d)` for its `d` digits, and the time complexity is `O(t · d)` overall: about 2·10^4 × 10 calls.

### What is the space complexity?

`O(1)` extra: only `n`, `d` and `total`.

### Interesting observations

- Only four numbers up to 10^9 are strong: 1, 2, 145 and 40585. Our tests use all four, and their neighbours.
- The factorials of digits could be stored once in a small table of 10 values. Here calling `factorial` each time is fast enough, and clearer.
- The same digit loop gave us a digit sum in earlier problems. Only the line inside it changed.

### Common mistakes

- Taking 0! as 0, so 40585 prints NO.
- Adding the digits instead of their factorials, so every one-digit number looks strong.
- Comparing the sum with `n` after the loop has made `n` zero.
- Starting the factorial product at 0, so every factorial is 0.

### Edge cases our tests check

All four strong numbers, every one-digit number, numbers with many zeros, numbers with the same digits as 145 or 40585 in another order, neighbours like 144 and 146, and 10^9.

### Interview follow-ups

- "Why are there no strong numbers with 8 or more digits?" An 8-digit number is at least 10^7, but its digit factorials add up to at most 8 × 9! = 2903040.
- "Store the ten factorials once." Fill a small table `fact[0..9]` before reading any input.

**Reflection links a new idea to an old one: a new check about digits is the old digit loop with a different tool called inside it.**
