## Problem

**Ketan in Ambala makes 1 LED strip for every number from 1 to `n` (1 ≤ n ≤ 2 × 10^5). A strip shows its number in binary, with no leading zeros: a lit lamp is 1 and a dark lamp is 0. A strip is a mirror strip when its binary form reads the same backwards. Print how many mirror strips there are.**

```text
Input:  10
Output: 5

Input:  100
Output: 19
```

This problem joins 2 loop ideas you already know. The outer loop visits every `x` from 1 to `n`, the "from 1 to n" clue that calls for a `for` loop. The inner loop is the digit loop, but in base 2: `% 2` gives the last bit and `/ 2` drops it. The new skill is to use the inner loop to **build** a new number, the reverse, and then compare it with the number we started from. For that we must keep the start safe, so the inner loop works on a copy.

## Understand The Problem

**Input.** 1 line with 1 number `n`. It is already read for you in the starter.

**Output.** 1 line with 1 number: how many `x` from 1 to `n` are mirror numbers.

Let us ask the careful questions first.

- What does "no leading zeros" mean? The binary form starts with its first 1. So 6 is written 110, never 0110. The leftmost lamp is always lit.
- Is 1 a mirror number? **Yes.** Its binary form is just 1, and 1 backwards is 1.
- Do we look at 0? **No.** The strips go from 1 to `n`. 0 is not on the list.
- Can an even number be a mirror number? **No.** An even number ends with the bit 0, but it starts with the bit 1. Backwards it would start with 0, so the 2 ends differ.
- How many bits can a number have? 2 × 10^5 is less than 2^18 = 262144, so every `x` has at most 18 bits.

> **Note:** In base 10, `x % 10` is the last digit and `x / 10` drops it. In base 2 it is the same idea with 2: `x % 2` is the last bit (0 or 1), and `x / 2` drops it. For 6: `6 % 2 = 0`, then `6 / 2 = 3`; `3 % 2 = 1`, then `3 / 2 = 1`; `1 % 2 = 1`, then `1 / 2 = 0`. The bits come out from the right: 0, 1, 1.

## Coming Up With The Solution

Let us start with small numbers and write their bits in a table.

**Example 1:** `n = 10` → `5`

Why this example? It is the first sample. It is small enough to write every binary form by hand, and it shows which numbers count.

| x | Binary | Backwards | Mirror? |
|---|---|---|---|
| 1 | 1 | 1 | yes |
| 2 | 10 | 01 | no |
| 3 | 11 | 11 | yes |
| 4 | 100 | 001 | no |
| 5 | 101 | 101 | yes |
| 6 | 110 | 011 | no |
| 7 | 111 | 111 | yes |
| 8 | 1000 | 0001 | no |
| 9 | 1001 | 1001 | yes |
| 10 | 1010 | 0101 | no |

5 numbers say yes: 1, 3, 5, 7 and 9. Every even number says no, just as we argued.

But a program cannot "write the bits and read them backwards" as text: we have no strings or arrays yet. We need a way to get the backwards form as a **number**, using only `% 2` and `/ 2`.

**Example 2:** reverse the bits of `x = 6`

Why this example? It shows how to build the reverse, and what happens to the zeros at the end of a number.

We take the bits of a copy `m` from the right and put each one at the right end of a new number `rev`. In base 10 we would put a digit at the end with `rev * 10 + d`. In base 2 it is `rev * 2 + bit`, because multiplying by 2 moves every bit one place to the left and makes room at the right.

| m | m % 2 (the bit) | rev after | m / 2 |
|---|---|---|---|
| 6 | 0 | 0 × 2 + 0 = 0 | 3 |
| 3 | 1 | 0 × 2 + 1 = 1 | 1 |
| 1 | 1 | 1 × 2 + 1 = 3 | 0 |

`rev = 3`, which is 11 in binary, that is 011 with the leading zero dropped. Since 3 is not 6, the number 6 is not a mirror number. The zero at the end of 6 simply vanishes at the front of the reverse, so the reversed number is smaller. That is exactly why even numbers never match: we do not need a special rule for them.

**Example 3:** reverse the bits of `x = 9`

Why this example? It is a mirror number with zeros in the middle, so we can see that those zeros are kept.

| m | m % 2 (the bit) | rev after | m / 2 |
|---|---|---|---|
| 9 | 1 | 0 × 2 + 1 = 1 | 4 |
| 4 | 0 | 1 × 2 + 0 = 2 | 2 |
| 2 | 0 | 2 × 2 + 0 = 4 | 1 |
| 1 | 1 | 4 × 2 + 1 = 9 | 0 |

`rev = 9`, the same as `x`. So 9, which is 1001, is a mirror number. The middle zeros stay, because a 1 comes after them.

**Example 4:** `x = 11`

Why this example? In base 10, 11 reads the same backwards. But its binary form is 1011, and backwards that is 1101, which is 13. So 11 is **not** a mirror number here. This example warns us not to reverse with `% 10` by habit.

**What did we learn?**

1. To test one `x`, reverse its bits into `rev` with `rev = rev * 2 + m % 2` and `m = m / 2`, then check `rev == x`.
2. The reverse must be built from a copy `m`, because the loop makes `m` equal to 0.
3. The answer is a count, so the outer loop over `x` adds 1 for each match.

> **Note:** Compare `rev` with `x`, the number you started with. After the bit loop, the copy `m` is always 0. If you compare `rev` with `m`, nothing ever matches.

**Observations.**

Let us count the mirror numbers by their number of bits.

| Bits | Mirror numbers | How many |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 11 | 1 |
| 3 | 101, 111 | 2 |
| 4 | 1001, 1111 | 2 |
| 5 | 10001, 10101, 11011, 11111 | 4 |
| 6 | 100001, 101101, 110011, 111111 | 4 |
| 7 | 1000001 to 1111111 | 8 |

The first bit and the last bit must both be 1. After that, the first half of the bits decides the second half. So the count doubles every 2 bits: 1, 1, 2, 2, 4, 4, 8, 8, and so on. This explains the second sample: up to 63 (6 bits) there are 1 + 1 + 2 + 2 + 4 + 4 = 14. From 64 to 100 there are 5 more 7-bit ones: 65, 73, 85, 93 and 99. In total, 19.

### Brute force

A person checks a strip by looking at both ends: is the first lamp the same as the last one? Then the second and the second last? We can do the same with numbers. First find `p`, the value of the top bit, by doubling from 1. Then the bit at value `p` is `(x / p) % 2`, and the bit at value `q` is `(x / q) % 2`.

```text
READ n
count ← 0
FOR x FROM 1 TO n:
    p ← 1
    WHILE p × 2 ≤ x:
        p ← p × 2
    q ← 1
    same ← true
    WHILE q < p:
        IF (x div p) mod 2 ≠ (x div q) mod 2 THEN same ← false
        p ← p div 2
        q ← q × 2
    IF same THEN count ← count + 1
PRINT count
```

For 9, `p` becomes 8. Then it compares the bits at 8 and 1 (both 1), and at 4 and 2 (both 0). Then `q = 4` is not below `p = 2`, so it stops: 9 counts.

It is correct and close to how we think. But it needs 2 inner loops per number, and the stop rule `q < p` is easy to get wrong by one. The reverse-and-compare way below needs only 1 inner loop and no top bit.

**A wrong turn: reversing in base 10.** The digit loop from earlier chapters uses `% 10` and `/ 10`, and habit can bring it back. Then the program counts 1 to 9, 11, 22 and so on. For `n = 10` it prints 9 instead of 5. The base in `%` and `/` must match the base of the question.

### Optimal

Reverse the bits of a copy, compare, and count.

```text
READ n
count ← 0
FOR x FROM 1 TO n:
    m ← x
    rev ← 0
    WHILE m > 0:
        rev ← rev × 2 + (m mod 2)
        m ← m div 2
    IF rev = x THEN count ← count + 1
PRINT count
```

3 small choices in it matter.

1. **`m ← x` and `rev ← 0` are inside the outer loop.** Every `x` needs its own copy and a fresh reverse. If `rev` were set to 0 only once, the bits of 2 would be added to the reverse of 1, and so on.
2. **The bit loop changes `m`, never `x`.** In C++, Java, C and JavaScript, `x` is the counter of the outer `for` loop. If the bit loop divides `x` down to 0, then `x++` makes it 1 again, the loop checks 1 forever, and the program never ends.
3. **The comparison is `rev = x`.** It uses the untouched `x`.

**Another wrong turn: counting from 0.** A loop `for (x = 0; x <= n; x++)` also checks 0. The bit loop does not run for 0, so `rev` stays 0, which equals `x`. Then 0 is counted, and every answer is 1 too big: `10` gives 6.

> **Note:** If you write the outer loop by hand, check its first and last values: it must start at 1 and include `n`. For `n = 1` the answer is 1, and for `n = 2` it is still 1. These 2 tiny inputs catch both a start at 0 and a stop before `n`.

## Writing The Solution

Before you submit, go through this list.

- Does the outer loop run from 1 to `n`, both included?
- Are `m = x` and `rev = 0` set inside the outer loop?
- Is the inner step `rev = rev * 2 + m % 2`, then `m = m / 2`, with 2 and not 10?
- Does the inner loop change only `m`?
- Is the check `rev == x`, not `rev == m`?
- Do you print the count once, after the outer loop?

**Is `int` enough?** Yes. `n` is at most 2 × 10^5. `rev` has the same number of bits as `x`, at most 18, so it stays below 262144. The count is at most `n`.

**Is it fast enough in Python?** The outer loop runs at most 2 × 10^5 times, and the inner loop at most 18 times per number. That is about 3.6 × 10^6 small steps, well inside the time limit. You could also skip even numbers, since they never match, and do half the work, but it is not needed.

**Read your code aloud once.** Take `x = 6` and say each line as you go. "The copy is 6 and the reverse is 0. The last bit is 0, so the reverse is 0 × 2 + 0 = 0, and the copy is 3. The last bit is 1, so the reverse is 1, and the copy is 1. The last bit is 1, so the reverse is 3, and the copy is 0. The loop ends. Is 3 equal to 6? No." If your code makes you say "is 3 equal to 0?" at the end, you are comparing with the copy. If it makes you say "the copy is 6 and the reverse is 1", the reverse was not reset.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 10`.

[[visual:mirror-dry-run]]

| x | Binary | rev | rev = x? | count after |
|---|---|---|---|---|
| 1 | 1 | 1 | yes | 1 |
| 2 | 10 | 1 | no | 1 |
| 3 | 11 | 3 | yes | 2 |
| 4 | 100 | 1 | no | 2 |
| 5 | 101 | 5 | yes | 3 |
| 6 | 110 | 3 | no | 3 |
| 7 | 111 | 7 | yes | 4 |
| 8 | 1000 | 1 | no | 4 |
| 9 | 1001 | 9 | yes | 5 |
| 10 | 1010 | 5 | no | 5 |

After `x = 10` the outer loop ends and the program prints 5. Look at the powers of 2: 2, 4 and 8 all reverse to 1, because all their zeros are at the end and vanish.

For the second sample, `n = 100`, the same loop finds 14 mirror numbers up to 63 and 5 more up to 100, and prints 19.

**More tests to try by hand.**

- `1` → 1 and `2` → 1: the smallest inputs.
- `3` → 2: 1 and 11.
- `4` → 2: 100 is not a mirror number.
- `11` → 5: 11 is 1011 in binary, so it does not count, even though it is a mirror number in base 10.

**How we checked it.** Our brute force writes each `x` in binary as text and compares the text with its reverse. It takes the bits in a very different way, so it is a good independent check. We ran both on many random `n`, on powers of 2 and their neighbours, and on the largest `n`. They always agree.

**What is the time complexity?** The outer loop runs `n` times. The inner loop runs once per bit of `x`, at most 18 times. So the work is O(n × bits), about 3.6 × 10^6 steps for the largest `n`. The two-ends brute force is also O(n × bits), but each number needs 2 inner loops, so it does about twice the work.

**What is the space complexity?** O(1): only `x`, `m`, `rev` and `count`.

**Common mistakes.**

- Comparing `rev` with the copy `m`, which is 0 after the loop.
- Dividing `x` itself in the bit loop, which breaks the outer loop.
- Using `% 10` and `/ 10`, which reverses the decimal digits.
- Starting the outer loop at 0, which counts 0.
- Writing `rev = rev * 10 + m % 2`, which mixes 2 bases.
- Setting `rev = 0` once, outside the outer loop.

> **Note:** For a quick self-test, run `1`, `2`, `10` and `11`. They cover the smallest input, an even number right at the end, the first sample, and the trap of a decimal mirror number.

**Interesting observations.**

- Every mirror number is odd, because its last bit must equal its first bit, which is 1.
- A number like 2^k − 1, which is all ones, is always a mirror number: 1, 3, 7, 15, 31 and so on.
- A number like 2^k + 1, which is a 1, then zeros, then a 1, is always a mirror number too: 3, 5, 9, 17, 33 and so on.

**Related problems.** `decimal-to-binary` takes the bits with the same `% 2` and `/ 2` steps. `palindromes-in-range` checks numbers that read the same backwards in base 10, with the same "reverse and compare" idea. `ones-in-binary-total` also visits every number from 1 to `n` and works on its bits.

**Interview follow-up.** What if `n` could be 10^18? A loop over every `x` would be far too slow. But the table of counts by bit length helps: a mirror number with `L` bits is fixed by its first half, so there are 2 to the power (half of `L`, rounded up, minus 1) of them. Add these counts for every length below the length of `n`, then count the mirror numbers of the last length that are not above `n` by looking at the first half of `n`. That needs only about 60 small steps.

**To count mirror numbers, loop `x` from 1 to `n`, reverse the bits of a copy with `rev = rev * 2 + m % 2` and `m = m / 2`, and count `x` when `rev` equals the untouched `x`.**
