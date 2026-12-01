## Problem

**For each `n` (from 0 to 10^18), replace `n` by the sum of its digits until one digit is left. Print that digit and how many rounds it took. Write `digitSum(n)`, and `solve(n)` that calls it in a loop.**

```text
Input          Output
3              2 3
9875           7 0
7              1 1
1000
```

9875 → 29 → 11 → 2 takes 3 rounds. 7 already has one digit, so 0 rounds. 1000 → 1 takes 1 round.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "what if `n` already has one digit?", because it decides where the loop checks its condition.

Let's break the statement into its **key parts**:

- We get `t` numbers, up to 2·10^4 of them.
- For each one we print **two numbers**: the final digit, then the **count of rounds**.
- A round is one call of `digitSum`. We stop **as soon as** the number has one digit.
- A one-digit `n` needs **0 rounds**.
- `n` can be **10^18**, so it needs 64 bits: `long long` / `long`.

Before any logic, let's write the shape of the code:

```cpp
long long digitSum(long long n) {
    // return the sum of the digits of n
}

void solve(long long n) {
    // call digitSum while n has two or more digits, count the calls, print both
}
```

`digitSum` returns a value. `solve` returns nothing; it prints. That is a `void` function.

### Questions about the input

- Can `n` be 0? **Yes.** It has one digit, so the answer is `0 0`.
- Can `n` already be one digit? **Yes.** Then 0 rounds.
- How big can `n` be? **10^18.** It has 19 digits, so it does not fit in a 32-bit `int`.
- How many rounds can there be? **At most 3** for these limits, as we will see.

> **Note:** "When do we stop?" is the real question in every repeat-until loop. Write the stop condition in words first: "stop when `n` is less than 10".

### Questions about the output

- Two numbers on a line, digit first, then rounds, with one space.
- One line per input number, in input order.

## Coming Up With The Solution

Let's look at some examples first.

```text
9875  ->  2 3
```

**Why this example?** It needs three rounds, the most possible here. Code that adds the digits only once prints `29 1`. We will use it for the hand run.

```text
7  ->  7 0
```

**Why this example?** It is the edge case: no round at all. Code that always does one round first prints `7 1`.

```text
1000  ->  1 1
```

**Why this example?** It has zeros inside. One round is enough, and the zeros add nothing.

Some observations:

- After one round, a number below 10^18 becomes at most 9 × 18 = 162. So the second round works on a tiny number.
- After the second round, the value is at most 9 + 9 = 18 (from 99), so a third round always ends it. That is why there are at most 3 rounds.
- `digitSum` itself is the same function as in earlier chapters: take `n % 10`, then `n / 10`, until `n` is 0.

### Brute force

The most direct idea is to work on the number as text: add up the characters as digits, and repeat while the text has more than one character.

```python
s = str(n)
steps = 0
while len(s) > 1:
    s = str(sum(int(c) for c in s))
    steps += 1
```

This is correct and fast enough here. But it switches between numbers and text again and again, and in C++ or Java it needs more code than the number version.

### Optimal

We write the number version with our two functions. `digitSum` peels off the last digit each time:

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
```

Then `solve` repeats it. The condition is checked **before** each round, so a one-digit `n` never enters the loop:

```python
def solve(n):
    steps = 0
    while n >= 10:
        n = digit_sum(n)
        steps += 1
    print(n, steps)
```

Let's run it by hand on `9875`, starting with `steps = 0`:

- `9875 >= 10`: `digit_sum(9875) = 9 + 8 + 7 + 5 = 29`. `n = 29`, `steps = 1`.
- `29 >= 10`: `digit_sum(29) = 2 + 9 = 11`. `n = 11`, `steps = 2`.
- `11 >= 10`: `digit_sum(11) = 1 + 1 = 2`. `n = 2`, `steps = 3`.
- `2 >= 10`? No. The loop ends. We print `2 3`.

> **Note:** A `while` loop checks first and may run zero times. A `do-while` loop runs once before it checks. For "how many rounds", zero must be possible, so `while` is the right tool.

A wrong turn worth seeing: a first try often writes `n = digit_sum(n)` once and prints it. It works for 1000 and for 23, so it looks fine. Then 9875 gives 29. **Lesson: "until" in a statement means a loop, not one step. Test an input that needs more than one round.**

A follow-up idea: the final digit alone has a formula. For `n > 0` it is `1 + (n - 1) % 9`, and for `n = 0` it is 0. But the formula does not tell us the number of rounds, so here we still need the loop.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the loop `while (n >= 10)`, checked before the first round? Yes.
- Is `steps` set to 0 inside `solve`, so each number starts fresh? Yes.
- Are `n` and the sum `long long` / `long`? Yes. In JavaScript we use `BigInt`, because 10^18 is more than 2^53.
- Do we print the digit first, then the rounds? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every round, and each printed line.

[[visual:digital-root-repeat-dry-run]]

### What is the time complexity?

The first round looks at up to 19 digits, and the next rounds at 3 digits or fewer. So each number is `O(d)`, where `d` is its digit count, and the time complexity is `O(t · d)` overall: about 2·10^4 × 25 digit steps.

### What is the space complexity?

`O(1)` extra: only `n`, `total` and `steps`.

### Interesting observations

- The loop always ends fast, because one round shrinks even a 19-digit number to at most 162.
- `digitSum` is reused without any change. Only the loop around it is new.
- The final digit is the remainder of `n` when divided by 9, with 9 in place of 0 (except for `n = 0`). This is why the formula works.

### Common mistakes

- Adding the digits only once.
- Using `do-while`, so a one-digit number reports 1 round.
- Using `int` for `n`, which cannot hold 10^18.
- Forgetting to reset `steps` for the next number.

### Edge cases our tests check

`n = 0`, every one-digit number, 10^18, the 18-digit number made of nines, powers of ten, multiples of 9, numbers just above the `int` limit, and many 18-digit numbers that need exactly 3 rounds.

### Interview follow-ups

- "Find the final digit in `O(1)`." Use `1 + (n - 1) % 9` for `n > 0`.
- "What if `n` has 10^5 digits?" Read it as a string, add its characters once, and the rest is small numbers.

**Reflection links a new idea to an old one: "repeat until" is the same `digitSum` tool, wrapped in a `while` loop with a counter.**
