## Problem

**Each coupon is a string of 1 to 18 digits, maybe with zeros in front. Print the number it stands for (no leading zeros) and that number times 2. Write the function `cleanAndDouble(s)` that returns this line.**

```text
Input          Output
3              250 500
000250         0 0
0000           98765432101 197530864202
98765432101
```

`000250` stands for `250`, and `250 * 2 = 500`. `0000` is `0`. The last coupon is bigger than a 32-bit `int` can hold.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With digit strings, the two big questions are "how many digits?" and "can there be zeros in front?". Both answers change the code here.

Let's break the statement into its **key parts**:

- We get `t` coupons, each a **string of digits**.
- We print **the number**, a space, and **the number times 2**.
- **No leading zeros** in the output. But a coupon of only zeros must print `0`, not an empty string.
- Up to **18 digits**, so the number can be close to `10^18`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
string cleanAndDouble(const string& s) {
    // text -> number, then number -> text, twice
}
```

Text goes in, text comes out. In the middle we need a real number, so we can multiply it.

### Questions about the input

- Can a coupon have leading zeros? **Yes**, like `000250`.
- Can it be only zeros? **Yes**, like `0000`. It stands for `0`.
- How long? **1 to 18 digits.**
- Is there a minus sign or a space inside? **No**. Only digits.

> **Note:** 18 digits means values up to `999999999999999999`, and the double is close to `2 * 10^18`. A 32-bit `int` stops at `2147483647`. A 64-bit `long long` / `long` goes up to about `9.2 * 10^18`, so both the number and its double fit.

### Questions about the output

- One line per coupon: the number, one space, the double.
- The double never has leading zeros either.

## Coming Up With The Solution

Let's look at a few examples first.

```text
000250  ->  250 500
```

**Why this example?** It is the normal case: some zeros in front, and a small number. The zeros must go.

```text
0000    ->  0 0
```

**Why this example?** Only zeros. If we "remove all leading zeros", nothing is left. The answer must still be `0`.

```text
98765432101  ->  98765432101 197530864202
```

**Why this example?** It has 11 digits, so it is bigger than `2147483647`. Any code that reads into an `int` breaks here.

Some observations:

- **Turning the text into a number removes the leading zeros for free.** `stoll("000250")` is `250`. `stoll("0000")` is `0`.
- Turning the number back into text with `to_string` / `String.valueOf` never writes leading zeros, and `0` becomes `"0"`.
- So the whole job is: **text to 64-bit number, multiply, number to text**.

### Brute force

We could work on the text only. Skip the zeros at the front, but keep at least one digit. Then double the number with school addition: go from the right, `2 * digit + carry`, write the last digit, carry the rest.

This works for any length, even 100 digits. But it is long, and the "keep at least one digit" rule and the final carry are both easy to get wrong. For 18 digits we do not need it, because a 64-bit number holds the value.

### Optimal

Let the converters do the work:

```python
def clean_and_double(s):
    value = int(s)
    doubled = value * 2
    return str(value) + " " + str(doubled)
```

In C++ it is `long long value = stoll(s);` and `to_string(value)`. In Java it is `long value = Long.parseLong(s);` and `String.valueOf(value)`.

Let's run it by hand on the first sample, starting with coupon 0:

- `s = "000250"`: `value = 250`, `doubled = 500`, answer `"250 500"`.
- `s = "0000"`: `value = 0`, `doubled = 0`, answer `"0 0"`.
- `s = "98765432101"`: `value = 98765432101`, `doubled = 197530864202`, answer `"98765432101 197530864202"`.

> **Note:** Use the 64-bit converter, not the 32-bit one. `stoi` in C++ throws an error for numbers past `2147483647`, and Java's `Integer.parseInt` throws `NumberFormatException`. The program stops and the judge shows a runtime error.

A wrong turn worth seeing: a learner removes the zeros by hand with `while (s[i] == '0') i++;` and prints `s.substr(i)`. It works for `000250`, but `0000` becomes an empty string and the line starts with a space. **Lesson: when you clean text by hand, test the case where everything gets cleaned away. Or let the number converter do it, because it already knows that `0000` is `0`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we use `stoll` / `Long.parseLong`, not the `int` versions? Yes.
- Is the double also 64-bit? Yes, `value * 2` on a `long long` stays 64-bit.
- Does `0000` print `0 0`? Yes.
- Is there exactly one space between the two numbers? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in picking the right converter and the right size.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the text read as a number, the double, and the printed line.

[[visual:digits-to-number-dry-run]]

### What is the time complexity?

Each coupon has at most 18 digits, so converting it is a few steps. The time complexity is `O(t)`, or `O(total digits)` if you count each digit.

### What is the space complexity?

`O(1)` extra for each coupon, plus the output we collect before printing.

### Interesting observations

- Text to number and back is a quick way to **normalise** digits: leading zeros disappear and `0000` becomes `0`.
- The size of the number decides the type. 9 digits fit an `int`; 18 digits need 64 bits.
- In JavaScript a normal `Number` keeps only about 15 to 16 exact digits, so the JavaScript solution uses `BigInt`.

### Common mistakes

- Reading with `stoi` or `Integer.parseInt`: a crash on long coupons.
- Printing the input text as it is, with its leading zeros.
- Removing every zero by hand and printing nothing for `0000`.
- Storing the double in an `int` even after reading the value into 64 bits.

### Edge cases our tests check

A single `0`, only zeros of every length, 18 nines, coupons with 17 zeros in front, numbers just above `2147483647`, and 20000 coupons.

### Interview follow-ups

- "What if a coupon can have 40 digits?" Then no built-in integer fits in C++ or Java; use the school addition from the brute force.
- "Print the number with commas, like `98,765,432,101`." Turn it into text and add a comma every three digits from the right.

**Reflection links a new idea to an old one: a converter is a loop of `value = value * 10 + digit` that someone already wrote and tested for you.**
