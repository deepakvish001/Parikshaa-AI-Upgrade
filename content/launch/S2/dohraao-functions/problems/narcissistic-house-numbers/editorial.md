## Problem

**A house number `n` (from 1 to 10^9) is proud when the sum of each digit raised to the number of digits equals `n`. Print `YES` or `NO` for each one, using three functions: `countDigits`, `power` and `digitPowerSum`.**

```text
Input          Output
4              YES
153            NO
100            YES
7              YES
370
```

`153` has 3 digits: `1 + 125 + 27 = 153`. `100` gives `1 + 0 + 0 = 1`, not 100. `7` has one digit, and `7^1 = 7`. `370` gives `27 + 343 + 0 = 370`.

## Understand The Problem

Let's not jump to code. This problem joins three small tools, and each one has its own trap. If we understand each tool first, we make fewer mistakes later.

> **Note:** In an interview, when a problem has a rule with a number in it ("raise to the power `k`"), ask where that number comes from. Here `k` is not fixed: it is the digit count of `n`, and it changes from number to number.

Let's break the statement into its **key parts**:

- We get `t` **house numbers**, one per line.
- For each one we need `k`, the **number of digits**. Zeros inside the number **count**.
- Each digit is raised to the power **`k`**, not always 3. The example 153 uses cubes only because 153 has three digits.
- We compare the sum with `n` and print **`YES`** or **`NO`**.

Before any logic, let's write the shape of the code:

```cpp
int countDigits(long long n) {
    // how many digits n has
}

long long power(long long base, int exp) {
    // base multiplied exp times
}

long long digitPowerSum(long long n) {
    // k = countDigits(n); add power(digit, k) for each digit
}
```

`digitPowerSum` is the boss: it calls `countDigits` once and `power` once for each digit.

### Questions about the house numbers

- How small can `n` be? **1.** And every single-digit number is proud, since `d^1 = d`.
- How big can `n` be? **10^9**, which has 10 digits. It fits in a 32-bit `int`.
- Can `n` have zeros inside? **Yes**, like `370` or `8208`. A zero adds `0^k = 0` to the sum, but it still counts as a digit.

### Questions about the sum

- How big can the sum be? **About 3.5·10^9.** For `999999999` it is `9 × 9^9 = 3486784401`. That is past the `int` limit of 2147483647, so the sum is `long long` in C++ and `long` in Java.

> **Note:** The input fits in `int`, but a value we compute from it does not. Ask "how big can it get?" for every variable, not only for the input.

### Questions about the output

- One word per line, `YES` or `NO`, in input order.

## Coming Up With The Solution

Let's look at a few examples.

```text
153   ->  1 + 125 + 27 = 153          ->  YES
```

**Why this example?** It is the simplest proud number with more than one digit, and the one in the statement. It is good for checking `power`.

```text
1634  ->  1 + 1296 + 81 + 256 = 1634  ->  YES
```

**Why this example?** It has 4 digits, so the power is 4, not 3. It catches the mistake of always cubing.

```text
370   ->  27 + 343 + 0 = 370          ->  YES
```

**Why this example?** It has a zero. The zero adds nothing to the sum, but it must still be counted as a digit, or `k` comes out wrong.

We will hand run `370`. It has the zero, which is the trickiest part.

Some observations:

- Proud numbers are rare: below 10^9 there are only 31 of them. Most answers are `NO`.
- `k` is computed once per number, not once per digit.
- The digits can be read from the right with `n % 10`, the same way as in a digit sum. The order of adding does not matter.

### Brute force

The most direct idea: read the number as text. The length of the text is `k`, and each character is a digit.

```python
total = sum(int(ch) ** len(text) for ch in text)
answer = "YES" if total == int(text) else "NO"
```

This is correct and short. But it hides all three tools behind `len` and `**`, and these are exactly the tools the problem asks us to build and reuse. Let's build them.

### Optimal

**Tool 1: `countDigits(n)`.** Drop the last digit with `n / 10` and count, until `n` is 0:

```python
def count_digits(n):
    count = 0
    while n > 0:
        count += 1
        n //= 10
    return count
```

**Tool 2: `power(base, exp)`.** Start at 1 and multiply `exp` times:

```python
def power(base, exp):
    result = 1
    for _ in range(exp):
        result *= base
    return result
```

**Tool 3: `digitPowerSum(n)`.** Find `k` once, then add `power(digit, k)` for each digit:

```python
def digit_power_sum(n):
    k = count_digits(n)
    total = 0
    while n > 0:
        total += power(n % 10, k)
        n //= 10
    return total
```

Let's hand run `370`, starting from the first call:

- `count_digits(370)`: `count = 1, n = 37`; `count = 2, n = 3`; `count = 3, n = 0`. It returns `k = 3`.
- Last digit `0`: `power(0, 3) = 0`, `total = 0`, `n = 37`.
- Last digit `7`: `power(7, 3) = 343`, `total = 343`, `n = 3`.
- Last digit `3`: `power(3, 3) = 27`, `total = 370`, `n = 0`.
- `370 == 370`, so we print `YES`.

A wrong turn worth seeing: a first try at `countDigits` sometimes loops `while n % 10 != 0`, reading it as "while there is a digit". For `370` the very first digit is 0, so the loop never runs and `k = 0`. Then each `power(d, 0) = 1`, the sum is 3, and the code prints `NO`. **Lesson: "is there a digit left?" means `n > 0`, not "is the last digit nonzero?". A zero is a real digit.**

> **Note:** Test `power` alone on `power(5, 3) = 125`, `power(7, 1) = 7` and `power(9, 0) = 1`. A loop that runs one time too few or too many shows up at once.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `countDigits` loop on `n > 0`? Yes, so zeros inside count.
- Does `power` start at 1 and multiply exactly `exp` times? Yes.
- Is `k` passed to `power`, not the number 3? Yes.
- Is the sum a 64-bit value? Yes, it can reach about 3.5·10^9.
- Does `digitPowerSum` work on a copy of `n`, so `main` still has `n` to compare? Yes: the function gets its own copy.

[[code-tabs]]

Notice how short this part is. The real work was in getting each small tool right.

## Testing / Reflection

Let's watch the code on the first sample: the digit count, the sum, and the answer for each house number.

[[visual:proud-numbers-dry-run]]

### What is the time complexity?

`countDigits` takes `k` steps, and `digitPowerSum` calls `power` `k` times with `k` steps each, so one number costs `O(k^2)` with `k ≤ 10`. That is a small constant, and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra for the logic, plus the output text.

### Interesting observations

- Three tools, each tested alone, join into one short function.
- Function parameters are copies: `digitPowerSum` can shrink its `n` to 0 while `main` keeps the original.
- Proud numbers are so rare that a list of all 31 would also work, but only after a program like ours found them.

### Common mistakes

- Always using the power 3, which only works for three-digit numbers.
- `countDigits` that stops at a zero digit, which breaks `370`, `407` and `8208`.
- `power` with a loop that runs `exp - 1` or `exp + 1` times.
- Keeping the sum in an `int`.

### Edge cases our tests check

All single-digit numbers, every proud number below 10^9, proud numbers with zeros inside (`370`, `407`, `8208`, `24678050`), neighbours of proud numbers, powers of ten, the largest value `1000000000`, and 10,000 numbers in one input.

### Interview follow-ups

- "How would you list all proud numbers up to `N`?" Loop from 1 to `N` and call `digitPowerSum`; pre-compute `power(d, k)` for all `d` and `k` to make it faster.
- "Is the list of proud numbers endless?" No. A number with 61 digits is at least 10^60, but its sum is at most `61 × 9^61`, which is smaller. So a proud number has at most 60 digits, and the list ends.

**Reflection links a new idea to an old one: a digit loop is the same tool in `digitSum`, `countDigits` and `digitPowerSum`; only the thing we add each round changes.**
