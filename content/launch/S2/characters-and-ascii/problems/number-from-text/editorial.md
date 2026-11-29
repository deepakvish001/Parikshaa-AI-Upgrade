## Problem

**We get codes made of up to 18 digits, maybe with leading zeros. For each one we must print the number it stands for, without leading zeros, and that number plus 1. We build the number ourselves with `c − '0'` inside a function `toNumber(s)`, using a 64-bit type.**

```text
Input      Output
3          7 8
007        2026 2027
2026       0 1
0
```

`007` stands for `7`. `2026` has no leading zeros. The code `0` stands for `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "How many digits?" decides the data type, and the wrong type here gives wrong answers without any error.

Let's break the statement into its **key parts**:

- We get `t` **codes**. Each code is a **string of digits**, not a number yet.
- A code can **start with zeros**. They do not change the value.
- We print **two numbers** per code: the value, and the value **plus 1**.
- We must **build the number ourselves** from the digits. No library parsing.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long toNumber(const string& s) {
    long long n = 0;
    // read the digits of s from left to right and build n
    return n;
}
```

We don't know the loop yet. But we know what goes in (a string), what comes out (a 64-bit number), and that `n` starts at `0`.

### Questions about the codes

- How many codes? **Up to 10^4.**
- How long is a code? **From 1 to 18 digits.**
- Can it be all zeros? **Yes**. Then the value is `0`.
- Can it have other characters? **No**. Only `0` to `9`.

### Questions about the value

- How big can it be? **Up to 999999999999999999**, just below 10^18.
- Does it fit in an `int`? **No**. An `int` stops at 2^31 − 1 = 2147483647, which is only 10 digits.
- Does it fit in 64 bits? **Yes**. A signed 64-bit integer goes past 9 · 10^18, so even the value plus 1, which is at most 10^18, fits.

> **Note:** Count the digits before you pick a type. Up to 9 digits fits in an `int`; up to 18 digits needs `long long` or `long`. A 19-digit number would need a string all the way.

### Questions about the output

- `t` lines, two numbers each, no leading zeros. For an all-zero code: `0 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2026   ->  2026 2027
```

**Why this example?** It is the easiest: no leading zeros, and the value is small. It checks that we read the digits in the right order.

```text
000000004294967296   ->  4294967296 4294967297
```

**Why this example?** It has 8 leading zeros, and the value is 2^32, far past an `int`. With an `int` it prints `0 1`.

```text
007, 2026, 0   ->  7 8, 2026 2027, 0 1
```

**Why this example?** It mixes leading zeros, a zero in the middle of `2026`, and a code that is only `0`. It is short enough to run by hand. We will use it for our hand run.

Some observations:

- A digit character is not the digit: `'7'` has code 55. The lesson's formula `c − '0'` turns it into `7`.
- When a new digit `d` arrives on the right, the old number moves one place left: it becomes `n * 10 + d`. For `20` and the digit `2`, that is `202`.
- If `n` is still `0`, then `0 * 10 + 0` is still `0`. So **leading zeros disappear on their own**.

### Brute force

The way we learn place values at school: strip the leading zeros, then walk the digits **from the right** and add each digit times its place value: 1, 10, 100, and so on.

```python
i = 0
while i < len(s) - 1 and s[i] == "0":
    i += 1
core = s[i:]
n = 0
place = 1
for c in reversed(core):
    n += "0123456789".index(c) * place
    place *= 10
```

This is correct. But it needs an extra pass to strip the zeros, a second variable for the place value, and a lookup to turn each character into a digit. The left-to-right idea does all of this with one line.

### Optimal

1. Start `n = 0`.
2. For each character `c`, from left to right: `d = c − '0'`, then `n = n * 10 + d`.
3. Return `n`. Keep it in `long long` (C++) or `long` (Java).

Let's run it by hand on the first sample, starting from index 0 of each code:

- `007`: `'0'` gives `n = 0 * 10 + 0 = 0`; the next `'0'` keeps `n = 0`; `'7'` gives `n = 0 * 10 + 7 = 7`. We print `7 8`.
- `2026`: `n = 2`, then `2 * 10 + 0 = 20`, then `20 * 10 + 2 = 202`, then `202 * 10 + 6 = 2026`. We print `2026 2027`.
- `0`: `n = 0`. We print `0 1`.

The output matches.

A wrong turn worth seeing: in Java, writing `int n = 0` compiles fine and passes every small example. But on `000000004294967296` the int wraps round past 2147483647, and the value comes out as `0`. In C++ the same overflow is undefined behaviour, so you cannot even trust what it prints. Another slip is printing the code text itself for the first number: it looks right for `2026` and wrong for `007`. **Lesson: choose the type from the largest possible value, and print the number you built, not the text you read.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `n` start at `0`? Yes.
- Do we use `c − '0'`, not `c`? Yes. Adding `c` would add 48 too much for every digit.
- Is `n` a 64-bit type? Yes, `long long` or `long`.
- Is `n + 1` also computed in 64 bits? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, one digit at a time: the digit, and the new value of `n`.

[[visual:number-from-text-dry-run]]

### What is the time complexity?

One step per digit, so the time complexity is `O(|s|)` per code and `O(t · |s|)` in total, at most 1.8 · 10^5 steps.

### What is the space complexity?

`O(1)` extra: the variable `n`.

### Interesting observations

- `n = n * 10 + d` is the reverse of the digit loop you know from numbers: `d = n % 10`, `n = n / 10` takes digits off, this puts them on.
- Leading zeros need no special case. The formula itself ignores them.
- The type is decided by the number of digits, not by the code. 9 digits fit in `int`; 18 need 64 bits.

### Common mistakes

- An `int` accumulator, which wraps (Java) or overflows (C++) past 2^31 − 1.
- Adding `c` instead of `c − '0'`.
- Printing the input text, which keeps the leading zeros.
- In JavaScript, using a normal `Number`, which is exact only up to 2^53. Use `BigInt`.

### Edge cases our tests check

A single `0`, a code of 18 zeros, `2147483647` and `2147483648` (the edge of `int`), `4294967295`, the biggest 18-digit value, zeros in the middle and at the end, and 10^4 codes at once.

### Interview follow-ups

- "What if the code has 10^5 digits?" No type holds it. Keep it as a string and work digit by digit, for example to test divisibility by 3 with the digit sum.
- "Read the number in base 2 instead." The same loop with `n = n * 2 + d`.

**Reflection links a new idea to an old one: building a number from text is the digit loop from the number chapter run backwards, with `c − '0'` as the bridge between a character and a digit.**
