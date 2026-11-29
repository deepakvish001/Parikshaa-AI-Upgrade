## Problem

**A token shows a whole number `n` (−10^9 ≤ n ≤ 10^9). Print `EVEN` if `n` is even, otherwise print `ODD`.**

```text
Input:  38
Output: EVEN
```

This is the first real decision of the chapter. The program must pick one of 2 outputs, and the choice depends on the input. That is exactly what `if-else` is for. The twist is the minus sign: some tokens are negative, and in C, C++, Java and JavaScript a negative number gives a negative remainder.

## Understand The Problem

**Input.** One line with 1 whole number `n`. The starter has already read it into an `int`.

- Can `n` be negative? **Yes**, down to −10^9.
- Can `n` be 0? **Yes.** 0 is even, because 0 = 2 × 0 with remainder 0.
- Does `n` fit in `int`? **Yes.** 10^9 is below the `int` limit of about 2.1 × 10^9.

**Output.** One word on one line: `EVEN` or `ODD`, in capital letters.

**Process.** Divide `n` by 2 and look at the remainder. If the remainder is 0, the number is even. If it is anything else, the number is odd.

> **Note:** In C, C++, Java and JavaScript, the remainder takes the sign of the left number. So `-15 % 2` is `-1`, and `-4 % 2` is `0`. In Python, `-15 % 2` is `1`. The value 0 is the only remainder that means the same thing in every language.

## Coming Up With The Solution

Let us sort some tokens by hand.

**Example 1:** `38` → `EVEN`

Why this example? It is the first sample. 38 = 2 × 19, so the remainder is 0. A plain positive even number shows the basic `if` path.

**Example 2:** `-15` → `ODD`

Why this example? It is the second sample, and it holds the trap. −15 = 2 × (−7) − 1, so C++ gives `-15 % 2` as `-1`. The remainder is not 0, so the number is odd. But it is also not 1.

**Example 3:** `0` → `EVEN`

Why this example? Zero is the number people forget. `0 % 2` is 0 in every language, so zero is even. A program that only thinks about "positive" numbers may get this wrong.

**Example 4:** `-1` → `ODD`

Why this example? It is the smallest negative odd number. Its remainder is `-1` in C++ and Java, so it is a short test for the trap.

**Observations.**

- The remainder of `n % 2` can be only 3 values: `0`, `1` or `-1`. `1` comes from positive odd numbers, `-1` from negative odd numbers.
- "Even" has one remainder, `0`. "Odd" has two remainders, `1` and `-1`.
- So the safe question is "is the remainder 0?". It has one answer for even numbers, whatever the sign.

### Brute force

Read the number as text, and look only at its last character. In base 10, a number is even exactly when its last digit is 0, 2, 4, 6 or 8. The minus sign is at the front, so it does not matter.

```text
READ n as text
last ← the last character of n
IF last is one of 0 2 4 6 8:
    PRINT EVEN
ELSE:
    PRINT ODD
```

This is a fine check, and it never meets a negative remainder. But it needs string work, and it hides the real idea: evenness is about division by 2.

### Optimal

```text
READ n
r ← n % 2
IF r == 0:
    PRINT EVEN
ELSE:
    PRINT ODD
```

For `38`, `r` is 0, the condition is true, and the `if` block prints `EVEN`. For `-15`, `r` is `-1` in C++, the condition is false, and the `else` block prints `ODD`. Exactly one block runs each time.

**A wrong turn.** Many beginners write the test for odd first:

```cpp
if (n % 2 == 1) {
    cout << "ODD\n";
} else {
    cout << "EVEN\n";
}
```

It is right for every positive number, so it passes `38` and `7`. But for `-15`, `n % 2` is `-1`. The test `-1 == 1` is false, so the `else` block runs and prints `EVEN`. That is wrong for half of all negative numbers. In Python this code happens to work, because Python's remainder is never negative. That makes the bug even harder to see when you move from Python to C++ or Java.

**Another wrong turn.** The right test with the words in the wrong blocks: `if (n % 2 == 0)` print `ODD`. Every single answer flips. Read your code aloud: "if the remainder is 0, it is even."

> **Note:** If you want to test for odd, write `n % 2 != 0`. That covers both `1` and `-1` in one test. Never compare the remainder with `1` when the number can be negative.

## Writing The Solution

Check these before you submit:

- Is my condition `n % 2 == 0` (or `n % 2 != 0`), and not `n % 2 == 1`?
- Do I use `==`, not `=`, inside the condition?
- Is `EVEN` printed in the block that runs when the remainder is 0?
- Are both words in capital letters?
- Did I test `-15`, `0` and `38`?

[[code-tabs]]

The C++ and Java code keep the remainder in a variable `r`, so you can see it in the dry run. The C and JavaScript code test `n % 2 == 0` directly. Both forms are the same decision.

## Testing / Reflection

Let us dry-run the code on the sample `38`.

[[visual:even-odd-dry-run]]

| Step | n | r | Block that runs | word |
|---|---|---|---|---|
| read | 38 | – | – | – |
| rem | 38 | 0 | – | – |
| check | 38 | 0 | if | EVEN |

Then `EVEN` is printed. Now do the same table in your head for `-15`: `r` is `-1` in C++, the test `r == 0` is false, the `else` block runs, and `ODD` is printed.

**What is the time complexity?** O(1). One remainder, one comparison and one print. The brute force looks at one character, also O(1) for a number of at most 11 characters.

**What is the space complexity?** O(1): one `int` and one short word.

**Interesting observations.**

- In Python, `-15 % 2` is `1`, because Python's `%` takes the sign of the right number. So the same `n % 2 == 1` line is right in Python and wrong in C++. A test with a negative number shows the difference at once.
- Even and odd numbers take turns on the number line: −2, −1, 0, 1, 2. So in any random range, about half the tokens go to each table.
- The last-digit idea works because 10 is even. It would not work in base 3.

**Common mistakes.**

- `n % 2 == 1` as the odd test, which fails on negative odd numbers.
- Printing the words in the wrong blocks.
- `if (n % 2 = 0)`, with one `=`. In C++ and Java this does not even compile, which is good: the compiler catches it.
- Writing `Even` or `even`. The judge wants `EVEN`, exactly.

> **Note:** Whenever a problem allows negative numbers, put at least one negative odd number in your own tests. It catches the most common remainder bug.

**Related problems.** `pass-or-fail-mark` makes the same 2-way choice, but with a comparison against a pass mark instead of a remainder. `divisible-by-k` asks the same question for any `k`, not only 2.

**Interview follow-up.** Can you test even or odd without `%`? Yes: in C++ and Java, `(n & 1) == 0` looks at the last bit of the number, and it is right for negative numbers too, because they are stored in two's complement. You will meet bit tricks much later.

**For even or odd, always test `n % 2 == 0`: the remainder 0 means even for every sign.**
