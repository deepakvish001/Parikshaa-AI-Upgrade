## Problem

**Two raffle tickets are compared by the sum of their digits. For each pair, print `FIRST`, `SECOND` or `EQUAL`, using a function `digitSum(n)` that you call for both tickets.**

```text
Input        Output
3            EQUAL
42 15        SECOND
1000 9       FIRST
381 29
```

In pair 1, both digit sums are 6. In pair 2, 1000 has digit sum 1 and 9 has digit sum 9, so the second ticket wins even though its number is smaller. In pair 3, 12 beats 11.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the question "how big can a ticket be?" decides the data type, and the wrong data type breaks the program before your logic even runs.

Let's break the statement into its **key parts**:

- We get `t` **pairs** of tickets, one pair per line.
- For each ticket we need its **digit sum**, not the number itself.
- We compare the **two digit sums** and print one of **three words**: `FIRST`, `SECOND` or `EQUAL`.
- The problem asks for **one function**, `digitSum`, and we call it **twice** per pair. This is the real lesson: write the digit loop once, use it many times.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int digitSum(long long n) {
    // return the sum of the digits of n
}
```

We don't know the body yet. But we know what goes in (one big whole number), what comes out (a small whole number), and that `main` will call it for `a` and for `b`.

### Questions about the tickets

- Can a ticket be 0? **No**. The smallest ticket is 1.
- How big can a ticket be? **Up to 10^18.** That is 19 digits for 10^18 itself.
- Does it fit in a 32-bit `int`? **No**. An `int` stops at 2147483647, about 2·10^9. We need `long long` in C and C++ and `long` in Java. In JavaScript a `Number` is exact only up to 2^53, so we read the tickets as `BigInt`.
- How big can a digit sum be? **At most 162**, for eighteen 9s. So the **answer** of `digitSum` fits in an `int` easily. Only the **parameter** must be big.

> **Note:** Two different sizes live in one function here: a huge input and a tiny output. Pick the type of each one on its own.

### Questions about the output

- What if the digit sums are equal? **Print `EQUAL`.**
- Do we print the sums? **No**, only the word.
- One line per pair, in the order of the input.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
381 29   ->  12 vs 11  ->  FIRST
```

**Why this example?** It is the plain case: different sums, and the first one wins. It is small enough to add up in our head.

```text
1000 9   ->  1 vs 9    ->  SECOND
```

**Why this example?** The bigger number loses. It shows that we must not compare `a` and `b` directly, and the zeros in 1000 add nothing.

```text
5 14     ->  5 vs 5    ->  EQUAL
```

**Why this example?** A one-digit ticket against a two-digit ticket with the same sum. Code that forgets the first digit gets 0 for the ticket 5 and prints the wrong word.

We will use 381 for our hand run of `digitSum`. It has three different digits, so we can see each one being added.

Some observations:

- `n % 10` gives the **last digit** of `n`. For 381 it is 1.
- `n / 10` (whole-number division) **drops the last digit**. 381 becomes 38.
- If we repeat these two steps, we visit every digit from right to left, and `n` becomes 0 after the last one.
- A number with `d` digits needs `d` rounds, so even 10^18 needs only 19 rounds.

### Brute force

You already wrote the sum of digits in S1, inside `main`. The most direct idea is to write that loop **twice**, once for each ticket:

```python
sa = 0
while a > 0:
    sa += a % 10
    a //= 10
sb = 0
while b > 0:
    sb += b % 10
    b //= 10
```

This is correct. But the two loops are copies. If you find a bug in one, you must remember to fix the other. And if the stall later compares three tickets, you need a third copy.

### Optimal

Let's put the loop in a function and call it twice. **Key insight: a function is a loop you write once and call by name; each call gets its own `n` and its own `total`.**

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
```

Let's run it by hand on 381, starting from the first round:

- `n = 381`: is `381 > 0`? Yes. `total = 0 + 1 = 1`, and `n` becomes 38.
- `n = 38`: is `38 > 0`? Yes. `total = 1 + 8 = 9`, and `n` becomes 3.
- `n = 3`: is `3 > 0`? Yes. `total = 9 + 3 = 12`, and `n` becomes 0.
- `n = 0`: is `0 > 0`? No. The loop ends and we return 12.

Then `main` does the same for 29, gets 11, sees `12 > 11` and prints `FIRST`.

> **Note:** Changing `n` inside `digitSum` does not change `a` in `main`. The function works on its own copy of the value. That is why we can call it on `a` and still print or reuse `a` later.

A wrong turn worth seeing: write the loop as `while n > 9`. It feels right, because "a one-digit number is done". But run it on 381: it adds 1, then 8, and when `n` is 3 it stops, because `3 > 9` is false. The 3 is never added, so it returns 9, not 12. On the ticket 5 it adds nothing and returns 0. **Lesson: after the loop, check what is left in `n`. If something is left, the loop stopped one round early.**

A second wrong turn: keep the loop right, but write the parameter as `int n`. In C++ the call `digitSum(a)` still compiles, but a ticket like 4294967296 is cut down to fit in 32 bits, and the function sums the digits of a different number. **Lesson: a big value must stay big all the way into the function, not only in `main`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the parameter of `digitSum` a `long long` / `long` (or a `BigInt` in JavaScript)? Yes.
- Does the loop run **while `n > 0`**, so the first digit is added too? Yes.
- Does `total` start at 0 **inside** the function, so each call starts fresh? Yes.
- Do we print `EQUAL` when the two sums match? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the loop condition and the types.

## Testing / Reflection

Let's watch the code on the first sample: the two digit sums of each pair, and the word that is printed.

[[visual:ticket-sum-dry-run]]

### What is the time complexity?

`digitSum` runs once per digit, and a ticket has at most 19 digits, so each call is `O(1)` in practice. With two calls per pair, the time complexity is `O(t)` overall, or `O(t · d)` if we count the `d` digits.

### What is the space complexity?

`O(1)` extra: the function keeps only `n` and `total`. The output text is `O(t)` characters.

### Interesting observations

- The size of a number and the size of its digit sum are very different. A 19-digit ticket has a digit sum of at most 162.
- Because each call has its own `total`, we can call `digitSum` as often as we like without resetting anything by hand.
- The loop `n % 10`, `n / 10` is a tool you will use again: for reversing a number, counting digits, or checking a palindrome.

### Common mistakes

- `while n > 9` instead of `while n > 0`: the first digit is never added.
- An `int` parameter or an `int` read in C++ or Java: tickets above 2147483647 give wrong sums, or `Integer.parseInt` crashes.
- Comparing `a` and `b` directly instead of their digit sums.
- In JavaScript, reading tickets with `Number`: above 2^53 the last digits are lost.

### Edge cases our tests check

One-digit tickets, tickets with many zeros, the largest ticket 10^18, eighteen 9s (digit sum 162), values just around 2^31 and 2^32, pairs that differ only in the first digit, pairs whose digits are the same in another order, and 10,000 pairs of long tickets.

### Interview follow-ups

- "Can you find the digit sum without changing `n`?" Copy it into a local variable first; in fact the parameter already is a copy.
- "Keep adding digits until one digit is left. What do you get?" Call `digitSum` again and again while the result is above 9.

**Reflection links a new idea to an old one: the digit loop from S1 did not change at all; putting it in a function made it reusable, and made its types a choice you write down once.**
