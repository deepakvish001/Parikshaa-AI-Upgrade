## Problem

**A pass number is a mirror number if it reads the same both ways. For each of `t` numbers between 0 and 4·10^9, print `YES` or `NO`, using a function `reverseNumber(n)` and a function `isMirror(n)` that calls it.**

```text
Input          Output
3              YES
121            NO
10             YES
0
```

`121` backwards is `121`: YES. `10` backwards is `01`, which is the number `1`: NO. `0` backwards is `0`: YES.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For digit problems, always ask about `0`, about zeros at the end, and about how big the number and its reverse can get.

Let's break the statement into its **key parts**:

- We get `t` **pass numbers**, one per line.
- Each number is **between 0 and 4·10^9**, written without leading zeros.
- For each number we print **`YES` or `NO`**, in capital letters.
- A mirror number is **equal to its own reverse**. This turns a question about "reading" into a question about numbers, which we can answer with `%` and `/`.
- The problem asks for **three functions**: `reverseNumber` builds the reverse, `isMirror` compares, `solve` handles one test case.

Before any logic, let's write the shape of the code:

```cpp
long long reverseNumber(long long n) {
    // return n with its digits in the opposite order
}

bool isMirror(long long n) {
    // return true if n is equal to its reverse
}
```

We don't know the bodies yet. But we know what goes in (one number), what comes out (a number, then a true or false), and that `isMirror` calls `reverseNumber`.

### Questions about the number

- Can `n` be 0? **Yes**, and 0 is a mirror number.
- Can `n` end in 0? **Yes**, for example 10 or 1210.
- Can a mirror number end in 0? **Only 0 itself.** A number has no leading zeros, so if it ends in 0 its reverse is shorter.
- How big can `n` be? **Up to 4·10^9.** That is already more than 2147483647, the largest 32-bit `int`.
- How big can the reverse be? **Almost 10^10**, for example the reverse of 1999999999 is 9999999991.

> **Note:** The size question decides the data type. Both `n` and `rev` must be `long long` in C++ and `long` in Java. With `int`, the program still compiles and runs, and gives a wrong answer without any warning.

### Questions about the output

- One line per number, in the order of the input.
- `YES` and `NO` in capital letters, nothing else on the line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
121   ->  YES
```

**Why this example?** It is the simplest mirror with more than one digit. Its reverse is itself, so we can see the idea "mirror means equal to its reverse" at once.

```text
10    ->  NO
```

**Why this example?** It ends in 0. Its reverse, built from digits, is `0 * 10 + 1 = 1`, and `1` is not `10`. It shows that the zeros at the end do count.

```text
0     ->  YES
```

**Why this example?** The loop "while `n > 0`" never runs for 0, so `rev` stays 0. We must check that this still gives the right answer, and it does: `0 == 0`.

We will use these three for our hand run. Together they cover a normal mirror, a trailing zero, and the number 0.

Some observations:

- `n % 10` is the **last digit** of `n`, and `n / 10` **drops** the last digit. We used both in S1 for digit sums and reversing.
- To put a digit `d` on the end of `rev`, we do `rev = rev * 10 + d`.
- If we take digits off the end of `n` and put each one on the end of `rev`, the first digit we take ends up first in `rev`. That is exactly the reverse.

### Brute force

The most direct idea: write the number as text and compare the text with itself read backwards.

```python
def is_mirror(n):
    s = str(n)
    return s == s[::-1]
```

This is correct. But it uses strings, which this chapter has not taught yet, and it hides the digit idea we want to practise. In C or C++ it also needs more code to turn a number into text. So let's build the answer with numbers only.

### Optimal

**The key insight: a mirror number is a number that is equal to its own reverse, and the reverse can be built digit by digit.**

```python
def reverse_number(n):
    rev = 0
    while n > 0:
        digit = n % 10
        rev = rev * 10 + digit
        n //= 10
    return rev


def is_mirror(n):
    return reverse_number(n) == n
```

Note that `reverse_number` changes its own copy of `n`. The `n` in `is_mirror` stays the same, so the comparison uses the original number.

Let's run it by hand, starting from the first number:

- `reverse_number(121)`: digit `1`, rev `1`, n `12`. Digit `2`, rev `12`, n `1`. Digit `1`, rev `121`, n `0`. Return `121`. Is `121 == 121`? Yes: `YES`.
- `reverse_number(10)`: digit `0`, rev `0`, n `1`. Digit `1`, rev `1`, n `0`. Return `1`. Is `1 == 10`? No: `NO`.
- `reverse_number(0)`: `0 > 0` is false, the loop never runs. Return `0`. Is `0 == 0`? Yes: `YES`.

A wrong turn worth seeing: in Java, a first try often writes `int rev = 0`. Try `3000000003`. The real reverse is `3000000003`, but an `int` can only hold up to `2147483647`, so `rev` wraps around to a negative number. No error is shown. The comparison fails and the program prints `NO` for a real mirror. **Lesson: before you pick a type, ask how big the result can get, not only the input.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `rev` set to 0 **inside** `reverseNumber`, so each call starts fresh? Yes.
- Does the loop drop a digit every time (`n = n / 10`)? Yes, so it always ends.
- Are `n` and `rev` both 64-bit? Yes: `long long` in C++, `long` in Java.
- Does `isMirror` compare with the original `n`, not the changed copy? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each digit that moves into `rev`, and what `solve` prints.

[[visual:mirror-number-dry-run]]

### What is the time complexity?

`reverseNumber` runs once per digit, and a number has at most 10 digits. So each number is `O(digits)`, which is `O(1)` here, and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra: only `rev`, `digit` and a copy of `n`. The output text is `O(t)` characters.

### Interesting observations

- `reverseNumber` is a **reusable tool**. The same function answers "reverse a number" and "is it a mirror?".
- A function gets its own copy of `n`, so changing `n` inside `reverseNumber` does not change the caller's `n`.
- The type of a variable depends on the biggest value it can **hold**, and here the reverse is bigger than the input.

### Common mistakes

- Building `rev` in a 32-bit `int`. Mirrors above 2147483647 then print `NO`.
- Using the shortcut "ends in 0, so NO" and forgetting that 0 is YES.
- Removing the zeros at the end before reversing, so 10 becomes 1 and prints `YES`.
- Comparing the reverse with the changed `n`, which is 0 after the loop.

### Edge cases our tests check

0, single digits, numbers that end in 0 (10, 100, 1210, 1000000000), mirrors just below and just above 2147483647, the largest number 4000000000, the biggest mirror 3999999993, and long inputs of 5·10^4 numbers.

### Interview follow-ups

- "Can you check a mirror without building the whole reverse?" Reverse only half of the digits and compare the two halves.
- "How many mirror numbers are there from 1 to 10^6?" Build them from their first half instead of testing every number.

**Reflection links a new idea to an old one: `isMirror` is just the S1 reverse-a-number loop, put in a function and compared with the original.**
