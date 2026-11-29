## Problem

**For each ticket number `n` (up to 10^18), add its digits and print `LUCKY` if that digit sum is prime, else `PLAIN`. Use two functions: `digitSum(n)` and `isPrime(x)`.**

```text
Input                  Output
4                      LUCKY
2003                   PLAIN
10                     PLAIN
121                    LUCKY
98
```

`2003` gives `2 + 0 + 0 + 3 = 5`, and 5 is prime. `10` gives 1, and 1 is not prime. `121` gives 4, which is `2 × 2`. `98` gives 17, which is prime.

## Understand The Problem

Let's not jump to code. This is a revision problem: both tools are ones we have already built. The real job is to see **which two tools** the problem needs and to join them in the right order.

> **Note:** In an interview, say the plan out loud before you write it: "first the digit sum, then a prime test on that sum". Two short sentences show that you broke the problem into parts.

Let's break the statement into its **key parts**:

- We get `t` **tickets**, one number per line.
- For each ticket we find the **digit sum**, not the number itself. We never test `n` for being prime.
- We test the **digit sum** for being prime and print **one word**: `LUCKY` or `PLAIN`.
- **1 is not prime.** The statement says it in bold because it is the most common trap here.

Before any logic, let's write the shape of the code:

```cpp
int digitSum(long long n) {
    // add the digits of n
}

bool isPrime(int x) {
    // true if x is prime
}

// in main: verdict = isPrime(digitSum(n)) ? "LUCKY" : "PLAIN"
```

We already know what goes in and what comes out of each function. The output of `digitSum` is the input of `isPrime`.

### Questions about the ticket numbers

- How big can `n` be? **Up to 10^18.** That does not fit in a 32-bit `int` (its limit is about 2.1·10^9), so `n` must be `long long` in C++ and `long` in Java. In JavaScript a normal number is exact only up to about 9·10^15, so we read `n` as a `BigInt`.
- Can `n` be 0? **No**, `n ≥ 1`, so the digit sum is at least 1.
- Can a ticket have zeros inside it? **Yes**, like `2003`. A zero adds nothing to the sum.

### Questions about the digit sum

- How big can the digit sum be? **At most 162**: eighteen nines give `18 × 9 = 162`. So the prime test runs on a small number, and `int` is enough for the sum.
- Can the digit sum be 1? **Yes**: `10`, `100`, `10^18`. And 1 must print `PLAIN`.

> **Note:** The size of `n` and the size of the digit sum are very different. Only `n` needs 64 bits. Asking "how big is each value?" for each variable, not just for the input, is a good habit.

### Questions about the output

- One word per line, in input order. There is always an answer.

## Coming Up With The Solution

Let's look at a few examples.

```text
2003  ->  sum 5   ->  LUCKY
```

**Why this example?** It is a normal case with zeros inside. The zeros add nothing, and 5 is a clear prime.

```text
10    ->  sum 1   ->  PLAIN
```

**Why this example?** It tests the rule "1 is not prime". Many prime tests forget it and call 1 prime.

```text
121   ->  sum 4   ->  PLAIN
```

**Why this example?** 4 is a perfect square, `2 × 2`. A prime test that stops one step too early never tries `d = 2` with `d * d == 4`, and calls 4 prime.

We will hand run the first sample. It has all three traps in four tickets.

Some observations:

- `digitSum` must see **every digit**, including zeros and the first digit.
- The value given to `isPrime` is at most 162, so even the slowest prime test is fast here.
- The two functions do not know about each other. We can test each one alone.

### Brute force

The most direct idea: treat the ticket as text, add each character as a digit, and then try **every** number from 2 to `s - 1` as a divisor of the sum `s`.

```python
s = sum(int(ch) for ch in ticket_text)
prime = s >= 2 and all(s % d != 0 for d in range(2, s))
```

This is correct, and since `s ≤ 162` it is even fast. But it skips the lesson: we want two reusable tools, `digitSum` for any number and `isPrime` with the faster `d * d <= x` rule from the last chapter.

### Optimal

**Tool 1: `digitSum(n)`.** The last digit of `n` is `n % 10`, and `n / 10` drops it. Repeat while `n > 0`:

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
```

**Tool 2: `isPrime(x)`.** Numbers below 2 are not prime. Then, if `x` has a divisor, it has one with `d * d <= x`, so we only try those:

```python
def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True
```

**Join them:** `isPrime(digitSum(n))`.

Let's hand run `121`, one loop round at a time, from the first round:

- `total = 0`, `n = 121`. Last digit `1`: `total = 1`, `n = 12`.
- Last digit `2`: `total = 3`, `n = 1`.
- Last digit `1`: `total = 4`, `n = 0`. Loop ends, `digitSum` returns 4.
- `isPrime(4)`: 4 is not below 2. `d = 2`: `2 * 2 = 4 <= 4`, and `4 % 2 == 0`, so it returns false. We print `PLAIN`.

A wrong turn worth seeing: a first try often writes the loop as `while d * d < x`. For `x = 4` the loop never runs (`4 < 4` is false), and the function returns true. **Lesson: when the loop limit comes from "d times d", the equal case belongs inside. Test your prime function on 4, 9 and 25 before you trust it.**

> **Note:** Test each tool alone first. Print `isPrime(1)`, `isPrime(2)`, `isPrime(4)`, `isPrime(97)` and `digitSum(2003)`. If all five match your hand answers, join them.

## Writing The Solution

If the plan is done, this part is easy. Some sanity checks before we write:

- Is `n` a 64-bit type (`long long` / `long` / `BigInt`)? Yes. The parameter of `digitSum` too, not only the variable in `main`.
- Does `isPrime` return false for 1? Yes, the `x < 2` check comes first.
- Is the loop limit `d * d <= x`, with the equal sign? Yes.
- Do we print exactly `LUCKY` or `PLAIN`, in capitals? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in choosing the tools.

## Testing / Reflection

Let's watch the code on the first sample: the digit sum, the prime test, and the word printed for each ticket.

[[visual:prime-tickets-dry-run]]

### What is the time complexity?

`digitSum` runs once per digit: at most 19 steps. `isPrime` runs at most `√162 ≈ 12` steps. So each ticket is `O(1)` (more exactly `O(number of digits)`), and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra for the logic, plus the output text.

### Interesting observations

- The output of one function is the input of the next. This is the most common way to join tools.
- The big number only matters in `digitSum`. After that, everything is small.
- The `d * d <= x` rule is overkill for numbers up to 162, but writing it right every time is the habit we want.

### Common mistakes

- Calling 1 prime (no `x < 2` check).
- Writing `d * d < x`, which calls 4, 9, 25, 49 and 121 prime.
- Writing `int digitSum(int n)`. The ticket is cut to 32 bits before the function even starts, and a different number gets tested.
- Reading the ticket into a plain JavaScript number, which loses the last digits of big tickets.

### Edge cases our tests check

Tickets with digit sum 1 (`1`, `10`, `10^18`), digit sums that are squares of primes (4, 9, 25, 49, 121), tickets just above `2^31`, single-digit tickets, the largest ticket `999999999999999999`, and 30,000 tickets in one input.

### Interview follow-ups

- "What if the ticket has 1,000 digits?" Read it as a string and add the characters; the sum is still small.
- "What if we must answer for every ticket from 1 to `N`?" Then pre-compute which sums up to 162 are prime once and reuse the table.

**Reflection links a new idea to an old one: a big problem is often two small tools you already have, joined so that one tool's answer is the other tool's question.**
