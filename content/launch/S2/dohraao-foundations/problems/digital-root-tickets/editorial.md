## Problem

**Each ticket is a number with up to 10^5 digits. We must add its digits again and again until one digit is left, and print that digit. The ticket `0` gives `0`.**

```text
Input                      Output
3                          6
48795                      0
0                          9
999999999999999999999
```

`48795` gives 33 and then 6. `0` is already one digit. The last ticket has 21 nines: their sum is 189, then 18, then 9.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. Polya's first question is "what is the unknown?": here, one digit per ticket.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- We get `t` **tickets**, one per line.
- A ticket is a **number written as text**, up to **10^5 digits**. That is far beyond `long long`, which holds about 19 digits.
- We **add the digits**, and **repeat** on the result while it has more than one digit.
- We print the **one digit** that is left. For `0` that digit is `0`.

We write the whole program ourselves, so let's write its shape first:

```cpp
long long textDigitSum(const string& ticket) {
    // add ch - '0' for every character
}

long long digitalRoot(long long n) {
    // one digit: return it; else digitalRoot(digit sum of n)
}

int main() {
    // read t, then each ticket as a string
    //     print digitalRoot(textDigitSum(ticket))
    return 0;
}
```

### Questions about the input

- Can a ticket be `0`? **Yes**.
- Can it have leading zeros? **No**, except `0` itself.
- How long can one ticket be? **10^5 digits**. All tickets together: at most 5·10^5.
- Does it fit in `long long`? **No**. We must read it as a **string**.

### Questions about the sizes inside

- How big is the first digit sum? At most `9 · 10^5 = 900000`. That fits easily in an `int`, so after the first step we work with normal numbers.
- How many steps after that? Very few: 900000 has 6 digits, so its sum is at most 54, then at most 13, then one digit.

## Coming Up With The Solution

Let's look at a few examples first.

```text
48795  ->  33  ->  6
```

**Why this example?** It needs two rounds of adding. One round is not enough.

```text
0  ->  0
```

**Why this example?** The smallest ticket. A popular shortcut answers 9 here, which is wrong.

```text
999999999999999999999 (21 nines)  ->  189  ->  18  ->  9
```

**Why this example?** It has 21 digits, too long for `long long`, and it needs three rounds.

Some observations:

- The ticket is too long to be a number, but each **character** is a digit, and `ch - '0'` gives its value. This is the "digits of a big number" idea from the characters chapter.
- After the first sum we have a **normal number**, and "add the digits, then do the same again on the result" is a definition **in terms of a smaller case**. That points to **recursion** with a clear base case: a number below 10 is its own answer.
- The recursion depth is tiny: at most about 4 calls.

### Brute force

Keep everything as text. While the text has more than one character, replace it by the text of its digit sum:

```python
while len(s) > 1:
    total = 0
    for ch in s:
        total += int(ch)
    s = str(total)
```

This is correct, and it is not even slow: the first round reads every digit once, and the later rounds are tiny. It only builds a few strings that we do not need. So here the brute force and the optimal have the same time complexity; the optimal version just says the idea more clearly.

### Optimal

Step 1, on text: `total = sum of (ch - '0')`. Step 2, on numbers: `digital_root(n)` returns `n` if `n < 10`, else `digital_root(digit_sum(n))`, where `digit_sum(n)` is itself a small recursion: `n % 10 + digit_sum(n // 10)`.

Let's run it by hand on `48795`, starting from index 0 of the text:

- Characters `4, 8, 7, 9, 5` give `total = 4 + 8 + 7 + 9 + 5 = 33`.
- `digital_root(33)`: 33 is not below 10, so `s = digit_sum(33) = 3 + 3 = 6`, and we call `digital_root(6)`.
- `digital_root(6)`: 6 is below 10. Base case: return 6. The waiting call returns the same 6.
- Print `6`.

A wrong turn worth seeing: the "rule of 9" says the digital root is `1 + (n - 1) % 9`. It is a nice fact, and it works for every positive number. But for `0` it gives `1 + (-1) % 9`. In Python `(-1) % 9` is `8`, so the answer is `9`. In C++ and Java `-1 % 9` is `-1`, so the answer happens to be `0`: right only by luck of the language. **Lesson: a formula has a domain; check the smallest input by hand before you trust it.**

A second wrong turn: `long long x; cin >> x;`. On the 21-digit ticket the read fails, and every later ticket is lost too. **Lesson: read the constraints first; "up to 10^5 digits" means a string.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the ticket read as a string, not a number? Yes.
- Is `ch - '0'` used, not the character code itself? Yes.
- Does `digital_root` have a base case for `n < 10`, which also covers `0`? Yes.
- Does each recursive call get a smaller number? Yes: a digit sum is smaller than any number with two or more digits.
- In Python, is the recursion limit raised to be safe? Yes, though the depth here is tiny.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the first digit sum, each recursive step, and each printed digit.

[[visual:digital-root-tickets-dry-run]]

### What is the time complexity?

The first sum reads each digit once: `O(L)` for a ticket of length `L`. The recursion works on a number below 10^6 and takes a few steps. So the time complexity is `O(total length)`, at most 5·10^5 steps.

### What is the space complexity?

`O(L)` for the ticket text, and `O(1)` for the tiny recursion stack.

### Interesting observations

- Big input, small middle: after one pass the problem becomes small, and any simple method works.
- `digit_sum` and `digital_root` are both recursive, with the same base case `n < 10`.
- The rule of 9 is a good check: for a positive ticket, the answer is 9 exactly when the digit sum is a multiple of 9.

### Common mistakes

- Reading the ticket as `long long`.
- Returning 9 for the ticket `0`.
- Adding the digits only once.
- Forgetting `- '0'`, so the sum uses character codes like 52 for `'4'`.

### Edge cases our tests check

The ticket `0`, one-digit tickets, tickets of only 9s, tickets longer than 19 digits, a ticket of 10^5 digits, many short tickets, and tickets whose digit sum needs three rounds.

### Interview follow-ups

- "Prove that the answer is `1 + (n - 1) % 9` for positive `n`." A number and its digit sum leave the same remainder when divided by 9, because 10 leaves remainder 1.
- "Do it with no recursion." A `while n >= 10` loop that replaces `n` by its digit sum.

**Reflection links a new idea to an old one: a huge number is a string of characters, and once we turn characters into a small number, the recursion from this chapter finishes the job.**
