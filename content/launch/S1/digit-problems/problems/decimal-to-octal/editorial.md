## Problem

**Read a whole number `n` from 0 to 10^18. Print it in base 8 (octal), left to right, with no leading zeros. The number 0 prints as `0`.**

```text
Input:  100
Output: 144
```

This is the binary method from the previous problem with 8 in place of 2. Each place is worth 8 times the place to its right: 1, 8, 64, 512, and so on. We find the biggest place first and walk down to 1, printing one digit at each place. The new lesson here is about the place value itself: it gets big, and the way you grow it can overflow.

## Understand The Problem

**Input.** One whole number `n`, Sadanand's catch of fish. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** No packs and no loose fish: print `0`.
- Can `n` be 10^18? **Yes.** It has 20 octal digits, because 8^19 ≤ 10^18 < 8^20.
- How big does the place value `p` get? Up to 8^19 = 144115188075855872. That is far past 2147483647, so `p` must be `long long` or `long` too, not just `n`.
- What digits can appear? Only 0 to 7. A place can hold at most 7, because 8 of them would make one of the next place.

**Output.** One line of digits from `0` to `7`. The first digit is not `0`, except for the number 0.

**Process.** Find the biggest power of 8 that is not more than `n`; call it `p`. Then, while `p > 0`: print `n / p`, keep `n % p`, and set `p = p / 8`.

> **Note:** In the story, the digits are pack counts. 100 fish make 1 crate (64 fish), 4 baskets (32 fish) and 4 loose fish: `144`. Each count is less than 8, or it would fill the next bigger pack.

## Coming Up With The Solution

Let us pack some catches by hand.

**Example 1:** `100` → `144`

Why this example? It is the first sample. The biggest power of 8 not more than 100 is 64. 100 / 64 = 1, rest 36. 36 / 8 = 4, rest 4. 4 / 1 = 4, rest 0. The digits are 1, 4, 4.

**Example 2:** `512` → `1000`

Why this example? It is the second sample. 512 = 8^3, so the first digit is 1 and `n` is 0 right after it. The 3 places 64, 8 and 1 still need their `0`. The loop must run on `p`, not on `n`.

**Example 3:** `0` → `0`

Why this example? It is the special case. With `p = 1` and the test `p <= n / 8`, `p` never grows. The printing loop runs once and prints 0 / 1 = 0.

**Example 4:** `1000000000000000000` → a line of 20 digits

Why this example? It is the largest input, and it is where the place value matters. `p` must climb to 8^19. If `p` were an `int`, it could not hold 8^11 = 8589934592, and the search for the first place would break.

**Observations.**

- The number of octal digits is the number of times `p` can grow by 8 before it passes `n`, plus 1.
- One octal digit stands for exactly 3 binary digits, because 8 = 2^3. So the octal form is about a third as long as the binary form: 20 digits instead of 60.
- The printing loop is identical to the binary one, with 8 in place of 2. Only the base changes.

### Brute force

Take remainders and build a text, putting each new digit in front:

```text
IF n == 0: PRINT "0"
text ← ""
WHILE n > 0:
    text ← (n mod 8) + text
    n ← n / 8
PRINT text
```

Our test tool uses this as a checker. Putting each digit in front fixes the order of the remainders. But it needs a growing text, while the lesson's method prints each digit at once, with only numbers.

### Optimal

```text
READ n              (64-bit)
p ← 1               (64-bit)
WHILE p ≤ n / 8:
    p ← p × 8
WHILE p > 0:
    PRINT n / p     (no space, no new line)
    n ← n mod p
    p ← p / 8
PRINT new line
```

**Why `p <= n / 8`?** The obvious test is `p * 8 <= n`: "can I grow one more place?" But `p * 8` makes a new number 8 times bigger than `p`, and that new number might not fit. `n / 8` only makes a smaller number. Both tests give the same answer whenever nothing overflows, so the safe one costs nothing.

**A wrong turn: an `int` place value with `p * 8 <= n`.** This is the overflow trap in action. In Java, say `p` is an `int`. It grows 1, 8, 64, and so on up to 8^10 = 1073741824. The next test works out `p * 8` in `int`: 8^11 does not fit, and it wraps around to 0. So `0 <= n` is true, `p` becomes 0, and from then on `0 * 8 <= n` is always true. The loop never ends, and the judge says Time Limit Exceeded. Every `n` from 2^30 up hits this.

**Another wrong turn: printing remainders at once.** `n % 8` gives the last octal digit first, so printing it at once writes the number backwards: 100 becomes `441`.

**A third wrong turn: overshoot and step back.** Some code finds the place with `while (p <= n) p = p * 8;` and then `p = p / 8;`. It works for every positive `n`. For 0, the first loop never runs, `p` is 1, and `p / 8` makes it 0. The printing loop then does nothing, and the line is empty.

> **Note:** Overflow does not only happen to the answer. Any helper variable that grows, like a place value or a power, needs the same question: "How big can this get, and can the next step pass the limit?"

## Writing The Solution

Check these before you submit:

- Are `n` and `p` both `long long` (C, C++) or `long` (Java)?
- Does the search test `p <= n / 8`, not `p * 8 <= n`?
- Does `p` start at 1, so that 0 prints `0`?
- Is the printing loop driven by `p > 0`?
- Is each digit printed with no space, and the line ended once?
- Is every printed digit between 0 and 7?

[[code-tabs]]

In JavaScript the code uses `BigInt`, because 10^18 is beyond the exact range of a `Number`. `BigInt` cannot overflow, but the C++, Java and C versions can, so they need the safe test.

## Testing / Reflection

Let us dry-run the code on the first sample, `100`.

[[visual:octal-dry-run]]

First, `p` grows to 8 and then 64. It stops at 64, because 64 ≤ 100 / 8 = 12 is false. Then:

| Round | p | n before | digit n / p | n after |
|---|---|---|---|---|
| 1 | 64 | 100 | 1 | 36 |
| 2 | 8 | 36 | 4 | 4 |
| 3 | 1 | 4 | 4 | 0 |

Now `p` becomes 0 and the loop stops. The line reads `144`. Check: 1 · 64 + 4 · 8 + 4 · 1 = 100.

**What is the time complexity?** O(b), where `b` is the number of octal digits: at most 20 rounds to find `p` and 20 to print.

**What is the space complexity?** O(1): just `n`, `p` and the digit.

**Interesting observations.**

- 2147483647, the largest `int`, is `17777777777` in octal: a 1 and ten 7s. That pattern comes from 31 binary ones split into groups of 3, with 1 left over at the front.
- 2^30 = 8^10, so 1073741824 is `1` and ten zeros in octal. It is exactly where the `int` place value starts to break, which is why it is a test.
- Base 16 works the same way, but digits 10 to 15 must print as the letters A to F, as the lesson shows.

**Common mistakes.**

- Growing `p` with `p * 8 <= n` in an `int`, so the loop never ends.
- Printing remainders in the order they come, so the octal is backwards.
- Stopping when `n` is 0, so the zeros at the end are lost.
- Printing nothing for `n` = 0.
- Using `p / 2` from the binary code by habit instead of `p / 8`.
- Printing a space after each digit.

> **Note:** When you copy code from a similar problem, check every constant. Here each 2 from the binary version must become an 8: in the search, in the growth step, and in the step down.

**Related problems.** `decimal-to-binary` is the same method with base 2. `product-of-digits` is a reminder that growing values, like a product, must be checked against the 64-bit limit too.

**Interview follow-up.** How would you print `n` in any base `b` from 2 to 10, read from the input? Replace every 8 with `b`. Then ask: what must change for `b` = 16, and why do the digits 10 to 15 need a cast to `char`?

**Find the biggest power of 8 with the safe test `p <= n / 8`, keep `p` 64-bit, and print `n / p`, `n % p`, `p / 8` while `p > 0`; 0 then prints `0` with no extra code.**
