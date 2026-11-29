## Problem

**Read a whole number `n` from 1 to 10^18. Print the number you get when every 0 digit is removed and the other digits close up. 1020300 becomes 123.**

```text
Input:  1020300
Output: 123
```

This is the digit loop from the lesson, with a new job inside it. The loop gives you the digits from the right, one per round. Most rounds keep the digit and put it at the right place in a new number. A 0 is simply skipped. The whole problem is about one question: where does each kept digit go?

## Understand The Problem

**Input.** One whole number `n`, the serial number on a milk can. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 10^18? **Yes.** That is 1 followed by 18 zeros, so the answer is 1.
- Can `n` have no zeros at all? **Yes.** Then the answer is `n` itself.
- Can the answer be empty? **No.** The first digit of `n` is never 0, so at least that digit stays.
- Does `n` fit in an `int`? **No.** You need `long long` in C and C++, and `long` in Java.

**Output.** One line with the new number. The kept digits stay in the same order as in `n`.

**Process.** Take the digits from the right. Skip each 0. Put the first kept digit at the ones place, the next kept digit at the tens place, the next at the hundreds place, and so on.

> **Note:** "Place value" means what a digit is worth because of where it stands. In 123, the 1 is worth 100, the 2 is worth 20 and the 3 is worth 3. To build a number from the right, you add each digit times its place: 3 × 1 + 2 × 10 + 1 × 100.

## Coming Up With The Solution

Let us run the stamp by hand on a few numbers.

**Example 1:** `1020300` → `123`

Why this example? It is the first sample. From the right the digits are 0, 0, 3, 0, 2, 0, 1. The two zeros at the end are skipped, then 3 lands at the ones place. The next 0 is skipped, 2 lands at the tens place, one more 0 is skipped, and 1 lands at the hundreds place. 3 + 20 + 100 = 123.

**Example 2:** `908` → `98`

Why this example? It is the second sample, with one 0 in the middle. 8 goes to the ones place, the 0 is skipped, and 9 goes to the tens place, not the hundreds place. A skipped digit does not use up a place.

**Example 3:** `12` → `12`

Why this example? There is no 0, so nothing should change. It is a good test of the order: if your code builds the number backwards, this small case already shows `21`.

**Example 4:** `1000000000000000000` → `1`

Why this example? It is the largest input, 10^18. Eighteen rounds see a 0 and do nothing. Only the last round finds the 1 and puts it at the ones place. It also needs 64 bits just to be read.

**Observations.**

- `place` moves only when a digit is kept. It counts kept digits, not rounds.
- Digits come out from the right, so the first digit you keep is the last digit of the answer. That is why we start at the ones place and move left.
- The answer is never bigger than `n`, so it fits in 64 bits whenever `n` does.
- `place` ends at 10 to the power of the number of kept digits. For 18 nines that is 10^18, which still fits in a 64-bit variable.

### Brute force

Treat the number as text and delete the characters:

```text
READ n
s ← n written as text
remove every "0" from s
PRINT s as a number
```

In Python this is `int(str(n).replace("0", ""))`. It is correct, and our test tool uses it to check the main solution. But it hides the arithmetic, and the learner at this stage has not met text tools yet. The digit loop below needs only `%`, `/`, `*` and `+`.

### Optimal

```text
READ n          (64-bit)
result ← 0
place ← 1
WHILE n > 0:
    d ← n % 10
    IF d != 0:
        result ← result + d * place
        place ← place * 10
    n ← n / 10
PRINT result
```

Each round looks at one digit. A kept digit is added at the current place, and then the place moves one step left. A 0 changes neither `result` nor `place`. After the loop, `result` holds the stamped number.

**A wrong turn: building it like a reverse.** In the lesson, reversing used `rev = rev * 10 + d`. It is tempting to reuse it here and just skip zeros. But that step pushes the earlier digits to the left. The first digit you take, the last digit of `n`, ends up in front. For 1020300 you get 321, not 123. Building from the right needs the place value, not the reverse step.

**Another wrong turn: moving `place` for every digit.** If `place = place * 10` sits outside the `if`, each 0 still uses up a place. Then 1020300 is rebuilt as 0 + 0 + 3000 + 0 + 200000 + 0 + 1000000 = 1020300. The zeros come back, and the program prints `n` unchanged.

> **Note:** Ask of every line in a loop: should it run every round, or only in some rounds? Here `n / 10` runs every round, but the two lines that build `result` run only for a digit that is not 0.

## Writing The Solution

Check these before you submit:

- Are `n`, `result` and `place` all `long long` (C, C++) or `long` (Java)? In C, do you print with `%lld`?
- Does `place` start at 1?
- Are both `result += d * place` and `place *= 10` inside the `if (d != 0)`?
- Does `n / 10` run in every round, also for a 0?
- Is the condition `n > 0`?
- Is the answer printed once, after the loop?

[[code-tabs]]

In JavaScript, a `Number` keeps only about 15 to 16 digits exactly, so `n` is a `BigInt`. With `BigInt`, write the ten as `10n` and the zero as `0n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `1020300`.

[[visual:no-zero-dry-run]]

| Round | n | d | Kept? | result | place after |
|---|---|---|---|---|---|
| 1 | 1020300 | 0 | no | 0 | 1 |
| 2 | 102030 | 0 | no | 0 | 1 |
| 3 | 10203 | 3 | yes | 3 | 10 |
| 4 | 1020 | 0 | no | 3 | 10 |
| 5 | 102 | 2 | yes | 23 | 100 |
| 6 | 10 | 0 | no | 23 | 100 |
| 7 | 1 | 1 | yes | 123 | 1000 |

Now `n` is 0 and the loop stops. The program prints 123. See how `place` stayed at 1 for the first two rounds and only moved when a digit was kept.

**What is the time complexity?** O(d), where `d` is the number of digits of `n`: one round per digit, at most 19 rounds.

**What is the space complexity?** O(1): just `n`, `d`, `result` and `place`.

**Interesting observations.**

- The same loop, with a different test in the `if`, keeps any digits you like: only even digits, only digits above 4, and so on. The place value part does not change.
- If you remove the `if` completely, the loop rebuilds `n` exactly. That is a nice way to check that the place value idea is right.
- Every kept digit is added once, at a place that is 10 times the place before. That is why the order of the kept digits never changes.

**Common mistakes.**

- Using `result * 10 + d`, so the digits come out reversed.
- Moving `place` for a 0 too, so the zeros come back.
- Keeping `result` or `place` in an `int`, so long numbers break.
- Testing `d != 0` after `n` has already been divided, so the wrong digit is checked.
- Printing inside the loop, so the output has many lines.

> **Note:** A good test set for this problem has a number with no zeros (like 12) and a number with zeros in many spots (like 4005). The first catches a reversed order. The second catches zeros that come back.

**Related problems.** `decimal-to-hex` also builds the output digit by digit, but from the biggest place first, using powers of 16. `first-plus-last-digit` uses the same loop from the right, but it only needs the two ends of the number.

**Interview follow-up.** How would you remove only one chosen digit `k`, say every 5, instead of every 0? The `if` becomes `d != k`. Then think: if `k` is not 0, can the answer become empty, for example for 555? What should the program print then?

**To build a number from the right, add each kept digit times `place` and move `place` only for a kept digit; `result * 10 + d` would reverse the order.**
