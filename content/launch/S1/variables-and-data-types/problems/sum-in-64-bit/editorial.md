## Problem

**2 classes play a business game. Class 10A raised `a` game rupees and Class 10B raised `b` game rupees, each up to 2·10^9. Print `Total: ` and their sum. The sum can reach 4·10^9, so it needs a bigger box than `int`.**

```text
Input:  2000000000 1500000000
Output: Total: 3500000000
```

The adding is easy. The real lesson is the **type** of the box that holds the answer.

## Understand The Problem

Read the bounds before you read anything else. They decide the type.

**Input.** One line with 2 whole numbers, `a` and `b`. The starter has already read them into `long long` (C, C++) or `long` (Java) variables.

- How big can each one be? Up to 2·10^9 = 2000000000. The largest `int` is 2^31 − 1 = 2147483647. So each input, alone, fits in `int`.
- How big can the sum be? Up to 2·10^9 + 2·10^9 = 4·10^9. That is almost twice the `int` limit.
- Can the amounts be small, like 1? **Yes.** The smallest sum is 2.

**Output.** One line: the word `Total`, a colon, one space, then the sum. Nothing else.

**Process.** One addition. But the addition must happen in a box that is big enough.

> **Note:** The rule from the lesson: look at the largest value the **answer** can reach, not just the input. Here every input fits in `int`, and the answer does not.

What happens if the answer does not fit? An `int` has 32 bits. When a sum passes 2147483647, the extra part does not vanish with an error. The value **wraps around** to the negative side, like a car's trip meter that rolls over from 99999 to 00000. Neither C++ nor Java warns you. The program just prints a wrong number.

## Coming Up With The Solution

Let us try a few inputs by hand and ask, each time, "does this sum fit in `int`?"

**Example 1:** `1500 2500` → `Total: 4000`

Why this example? It is the first sample. Small values: every type gets this right. It checks only the label.

**Example 2:** `2000000000 1500000000` → `Total: 3500000000`

Why this example? It is the second sample. 3500000000 is bigger than 2147483647. An `int` would print `Total: -794967296` here, a negative total from 2 positive amounts.

**Example 3:** `1073741823 1073741824` → `Total: 2147483647`

Why this example? The sum is exactly the largest `int`. It still fits, so an `int` program passes. Tests like this show where the line is.

**Example 4:** `1073741824 1073741824` → `Total: 2147483648`

Why this example? Just 1 more than Example 3, and now an `int` breaks. The smallest overflow is the sharpest test.

We will follow Example 1 in the dry run, because it is the sample you can check by heart, but keep Example 2 in mind for the type.

**Observations.**

- 2 inputs that fit in `int` can still make a sum that does not.
- `long long` / `long` holds up to about 9·10^18, so 4·10^9 is tiny for it.
- In Python every whole number can grow as big as needed, so there is no overflow. In JavaScript a `Number` holds whole numbers exactly up to 2^53 − 1, about 9·10^15, so 4·10^9 is safe there too.

### Brute force

Do what you would do in a notebook: write the 2 numbers one under the other and add digit by digit from the right, carrying a 1 when a column passes 9.

```text
pad the shorter number with zeros on the left
carry ← 0
FOR each column from right to left:
    s ← digit of a + digit of b + carry
    write the last digit of s, carry ← the rest
IF carry is left: write it in front
PRINT "Total: " and the written digits
```

This never overflows, because it works on digits, not on one big box. It is a good checker. But it is long, and it needs ideas you have not met yet (loops). The language already adds numbers for us, if we give it a box that is big enough.

### Optimal

Keep everything in a 64-bit box:

```text
READ a, b            (already in long long / long)
total ← a + b        (total is long long / long too)
PRINT "Total: ", total
```

**A wrong turn.** "Each input fits in `int`, so I will read into `int`." In C that looks like `int a, b;` with `scanf("%d %d", ...)` and `printf("%d", a + b)`. On `2000000000 1500000000` the sum wraps and the program prints `Total: -794967296`. The judge says Wrong Answer.

**Another wrong turn.** The inputs are `long long`, but the total is written as `int total = a + b;`. The sum is first computed correctly, then squeezed into a 32-bit box, and it wraps again. One small `int` anywhere on the path is enough to break the answer.

> **Note:** In C, the type and the format must match. A `long long` is read and printed with `%lld`. Printing a `long long` with `%d` gives garbage, even when the value itself is right.

## Writing The Solution

The code is 2 lines of work. Check these before you submit:

- Is `total` a `long long` (C, C++) or `long` (Java), not an `int`?
- In C, do I use `%lld` for reading and for printing?
- Is the label exactly `Total: `, with a capital T, a colon and one space?
- Did I print nothing else, like `Enter numbers`?
- Did I test with `2000000000 2000000000`, the largest case?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `1500 2500`.

[[visual:class-total-dry-run]]

| Step | a | b | total | printed |
|---|---|---|---|---|
| read | 1500 | 2500 | – | – |
| add | 1500 | 2500 | 4000 | – |
| print | 1500 | 2500 | 4000 | `Total: 4000` |

Now do the same on paper with `2000000000 1500000000`. The table looks the same, with total 3500000000. With an `int` total, the add row would show −794967296 instead. That one row is the whole bug.

**What is the time complexity?** O(1). One addition and one print.

**What is the space complexity?** O(1): 3 boxes, `a`, `b` and `total`, 8 bytes each.

**Interesting observations.**

- The wrapped value is not random. 3500000000 − 2^32 = −794967296. The box keeps only the last 32 bits.
- Using `long long` everywhere costs almost nothing in speed. When in doubt, choose the big type.
- A sample with small numbers can hide an overflow. Always test the largest input.

**Common mistakes.**

- An `int` input or an `int` total.
- `%d` instead of `%lld` in C.
- `Total:4000` (no space) or `total: 4000` (small t).
- Trusting that "it worked on the first sample".

> **Note:** Make it a habit: for every problem, write down the largest possible answer before you choose a type. 4·10^9 > 2147483647 means `long long` / `long`.

**Related problems.** `mobile-number-long` stores a 10-digit number that never fits in `int`. `swap-and-sum-big` goes up to 10^18, where even JavaScript needs `BigInt`.

**Interview follow-up.** What if there were 3 classes, each up to 2·10^9? The sum reaches 6·10^9, still far below 9·10^18, so `long long` / `long` is still enough. What if there were 10^9 classes? Then you would check the largest sum again before you trust any type.

**Choose the type from the largest answer, not from the input: 2 safe `int` values can make an unsafe sum.**
