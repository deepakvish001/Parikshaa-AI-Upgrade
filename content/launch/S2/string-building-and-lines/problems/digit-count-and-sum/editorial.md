## Problem

**For each number from `0` to `10^18`, print how many digits it has and the sum of its digits. Write the function `digitInfo(n)` that returns this line, using `to_string` / `String.valueOf`.**

```text
Input     Output
3         4 10
2026      1 0
0         2 9
45
```

`2026` has 4 digits with sum `2 + 0 + 2 + 6 = 10`. `0` has 1 digit with sum `0`. `45` has 2 digits with sum `9`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For digit questions, always ask "can the number be 0?". Zero is the number that breaks the most digit loops.

Let's break the statement into its **key parts**:

- We get `t` **numbers**, one per line.
- For each one we print **two answers**: the **digit count** and the **digit sum**.
- `0` has **one digit**, not zero digits.
- Numbers go up to **`10^18`**, which has 19 digits.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string digitInfo(long long n) {
    // count the digits of n and add them up
}
```

A number goes in, and a line of text comes out.

### Questions about the numbers

- Can a number be 0? **Yes**. Its answer is `1 0`.
- Can it be negative? **No**. So there is no minus sign in the text.
- How big? **Up to `10^18`.** That does not fit in an `int` (which stops at `2147483647`), so we read it as `long long` / `long`.
- Is `10^18` itself allowed? **Yes**. It has 19 digits and its digit sum is `1`.

> **Note:** "How big can it be?" decides the type. `10^18` fits in a 64-bit number, which goes up to about `9.2 * 10^18`. If you read it into an `int`, C++ `cin` fails and Java `Integer.parseInt` throws an error.

### Questions about the output

- One line per number: the count, one space, the sum.
- The largest sum is for `999999999999999999`: 18 nines, sum `162`. Small numbers, so an `int` is enough for the sum.

## Coming Up With The Solution

Let's look at a few examples first.

```text
45    ->  2 9
```

**Why this example?** The simplest case: two digits, `4 + 5 = 9`.

```text
0     ->  1 0
```

**Why this example?** Zero is written as one character `"0"`, so it has one digit. Many loops get this wrong.

```text
1000000000000000000  ->  19 1
```

**Why this example?** The largest allowed number. It has 19 digits, and only one of them is not zero. It also checks that we read 64-bit numbers.

Some observations:

- **The text of a number has one character per digit.** So the length of `to_string(n)` is the digit count.
- Each character `ch` is a digit, and **`ch - '0'`** turns it into its value, as we learned with character codes.
- `to_string(0)` is `"0"`, which has length 1. **The text way gets zero right with no special case.**

### Brute force

The arithmetic way: take the last digit with `n % 10`, add it, remove it with `n / 10`, and count, until `n` becomes 0.

```python
count, total = 0, 0
while n > 0:
    total += n % 10
    count += 1
    n //= 10
```

This is correct for every number except `0`: the loop never runs, so the count is `0`. To fix it, you need a special case or a loop that runs at least once. It works, but it is easy to forget.

### Optimal

Turn the number into text and read the text:

```python
def digit_info(n):
    s = str(n)
    total = 0
    for ch in s:
        total += ord(ch) - ord("0")
    return str(len(s)) + " " + str(total)
```

In C++: `string s = to_string(n);`, then `total += ch - '0';` for each `ch`, and `s.size()` is the count. In Java: `String s = String.valueOf(n);` with `s.charAt(i) - '0'` and `s.length()`.

Let's run it by hand on `2026`, starting at index 0:

- `s = "2026"`, so the count is `4`.
- index 0: `'2'`, `total = 2`.
- index 1: `'0'`, `total = 2`.
- index 2: `'2'`, `total = 4`.
- index 3: `'6'`, `total = 10`.
- The answer is `"4 10"`.

> **Note:** Turning a number into text is a good trick whenever the question is about **digits**: how many, which one is first, is it a palindrome. Text gives you an index for every digit.

A wrong turn worth seeing: a learner writes `int n; cin >> n;` because the numbers "look small" in the samples. For `10^18`, `cin` fails, `n` gets a wrong value, and every number after it reads as `0`. **Lesson: choose the type from the constraints, not from the samples.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `n` read as 64-bit? Yes, `long long` / `long`.
- Does `0` give `1 0`? Yes, `to_string(0)` is `"0"`.
- Does `ch - '0'` turn `'7'` into `7`? Yes.
- Is there one space between the two answers? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in choosing the text way, which has no zero trap.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the text of each number and the sum growing digit by digit.

[[visual:digit-info-dry-run]]

### What is the time complexity?

Each number has at most 19 digits, so each one is a few steps. The time complexity is `O(t)`, or `O(total digits)`.

### What is the space complexity?

`O(1)` extra: the text of one number has at most 19 characters. Plus the output we collect before printing.

### Interesting observations

- The text way and the `% 10` way give the same answers, except that the plain `while (n > 0)` loop says `0` has no digits.
- A `do ... while` loop also fixes zero, because it runs at least once.
- The digit sum of `10^18` is `1`, but the digit sum of `10^18 - 1` is `162`. Neighbours can have very different sums.

### Common mistakes

- `while (n > 0)` that gives `0` digits for `0`.
- Reading into an `int`: wrong values or a crash for big numbers.
- Adding the character code (`'7'` is 55) instead of the digit (`7`).
- Printing the sum before the count.

### Edge cases our tests check

`0` alone and many zeros, one-digit numbers, powers of ten up to `10^18`, 18 nines, numbers just above `2147483647`, and 40000 numbers.

### Interview follow-ups

- "Is the digit sum divisible by 9?" Then the number is divisible by 9 too; you can check it on the text.
- "Find the largest digit." The same loop, keeping a maximum instead of a sum.

**Reflection links a new idea to an old one: `to_string` turns a number question into a string question, and string questions we already know how to walk.**
