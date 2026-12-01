## Problem

**For each board, a positive number `N` with up to 10^5 digits and a divisor `k` equal to 3 or 9 are given. In 1 step the number goes up by 1 or down by 1. Print the fewest steps that make the number a multiple of `k`.**

```
Input:
5
15 3
100 9
7 9
22 3
5 3

Output:
0
1
2
1
1
```

15 is already a multiple of 3, so 0 steps. 100 goes down 1 step to 99, which is 9 · 11. 7 goes up 2 steps to 9. 22 goes down 1 step to 21. 5 goes up 1 step to 6.

## Understand The Problem

In our own words: Ms. Iyer writes a long number on the board and names `k`, which is always 3 or 9. A student may add 1 or subtract 1, again and again. We want the smallest number of such changes that lands on a multiple of `k`. The number 0 counts as a multiple, and since `N` is at least 1, going down never has to pass below 0 before it meets a multiple.

The phrases that matter:

- **"up to 10^5 digits".** This is the most important line of the whole statement. A `long long` holds numbers up to about 9.2 · 10^18, which is only 19 digits. Our number can have 10^5 digits. It cannot be stored in any built-in integer type of C++ or Java. We must keep it as text.
- **"`k` is 3 or 9".** Not any `k`: only these 2. That is a strong hint. 3 and 9 are exactly the divisors for which the old school rule "add up the digits" works.
- **"up by 1 or down by 1".** We can move in both directions. So the answer depends on how far `N` is from the multiple just below it and from the multiple just above it.
- **"the total number of digits is at most 10^5".** All boards together have at most 10^5 digits. We may look at every digit once.

Let us name the remainder: `r = N mod k`, a number from 0 to `k - 1`. The multiple just below `N` is `N - r`, which is `r` steps down. The multiple just above `N` is `N - r + k`, which is `k - r` steps up. Any other multiple is even further away. So the answer is `min(r, k - r)`. When `r = 0`, this gives 0, which is right: `N` is already a multiple.

Here is the formula for every remainder when `k = 9`:

| `r` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| steps down | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| steps up | 0 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
| answer | 0 | 1 | 2 | 3 | 4 | 4 | 3 | 2 | 1 |

The answer is never more than 4 for `k = 9`, and never more than 1 for `k = 3`. The row "steps up" has 0, not 9, under `r = 0`: a number that is already a multiple needs no step at all.

So the whole problem is: find `N mod k` for a number that does not fit in any integer type.

**The clue in the statement.** 2 lines decide the tool. "Up to 10^5 digits" says: the number is text, not an integer. "`k` is 3 or 9" says: use the digit sum, because a number and the sum of its digits leave the same remainder when divided by 3 or by 9. When you see a huge number and the divisors 3 or 9, read the number as a string and add up its digits.

> **Note:** A limit like "up to 10^5 digits" is not a limit on the value. It is a limit on the length of the text. A `long long` holds every number of up to 18 digits, only some of 19 digits, and none of 20 or more, so the statement is telling you to read it as a string.

## Coming Up With The Solution

**The first question to ask:** how can we find `N mod 9` without ever building `N`? We work with small examples first, where we can still check by plain division.

**Example 1:** `N = 100`, `k = 9` → 1.

**Why this example?** 100 = 9 · 11 + 1, so `r = 1`. The digits are 1, 0 and 0, and their sum is also 1. The multiple below is 99, 1 step down. The multiple above is 108, 8 steps up. `min(1, 8) = 1`. The example shows that going down can be shorter than going up.

**Example 2:** `N = 7`, `k = 9` → 2.

**Why this example?** Here `r = 7`. Going down to 0 takes 7 steps. Going up to 9 takes `9 - 7 = 2` steps. So this time going up wins. The 2 directions really are both needed: in Example 1 down wins, here up wins.

**Example 3:** `N = 22`, `k = 3` → 1.

**Why this example?** 22 = 3 · 7 + 1, so `r = 1`, and 2 + 2 = 4, and 4 = 3 · 1 + 1. The digit sum gives the same remainder 1. We go down to 21.

**Example 4:** `N = 999999999999999998`, `k = 9` → 1.

**Why this example?** It has 18 digits, so it still fits in a `long long`, whose largest value is 9223372036854775807. The digit sum is 17 · 9 + 8 = 161, and 161 = 9 · 17 + 8, so `r = 8` and the answer is `min(8, 1) = 1`: go up 1 step to 10^18. A program that reads `N` as a `long long` still gets this right. 1 more digit and it would not.

**Example 5:** `N = 9223372036854775808`, `k = 9` → 1.

**Why this example?** This is exactly 1 more than the largest `long long`. It has 19 digits. The digit sum is 89, and 89 = 9 · 9 + 8, so `r = 8` and the answer is 1. For our digit-sum method this board is no harder than Example 4. For a program that stores `N` in a `long long`, it is the first board that breaks.

**Why does the digit sum work?** Look at what a digit is worth. In 4725, the digit 7 is worth 7 · 100. Now 100 = 99 + 1, and 99 is a multiple of 9 (and of 3). So 7 · 100 = 7 · 99 + 7 leaves the same remainder as 7 when divided by 9. The same holds for every power of 10: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, and so on. Each power of 10 is "a multiple of 9, plus 1". So each digit `d` in any position leaves the same remainder as `d` itself. Adding up:

4725 = 4 · 1000 + 7 · 100 + 2 · 10 + 5 leaves the same remainder as 4 + 7 + 2 + 5 = 18.

So `N mod 9 = (sum of digits) mod 9`, and since 9 is a multiple of 3, also `N mod 3 = (sum of digits) mod 3`. Check: 4725 = 9 · 525, and 18 = 9 · 2, both remainder 0.

This is why the statement only allows 3 and 9. For `k = 7` the rule fails: 14 is a multiple of 7, but 1 + 4 = 5 is not.

**The tempting wrong turn.** The fastest code to type is: read `N` into a `long long`, compute `N % k`, print `min(r, k - r)`. It passes all the samples, because every sample number has at most 18 digits. **But this gives the wrong answer!** A hidden board has a number with 25 digits, or 10^5 digits. `cin >> n` cannot store it. In C++, the read fails: `n` becomes the largest `long long`, the stream goes into a failed state, and every later read in the file fails too. The program prints numbers, but they are wrong. In Java, `Long.parseLong` throws an exception, and the program crashes. Python's `int()` handles 25 digits, but it refuses strings longer than 4300 digits by default and raises a `ValueError`, so the 10^5-digit board crashes Python too.

### Brute force

The brute force does what the statement says, literally. Turn the text into a true integer (Python can do that when we lift its digit limit with `sys.set_int_max_str_digits(0)`). Then try 0 steps, 1 step, 2 steps, and so on: stop at the first `d` where `N + d` or `N - d` is a multiple of `k`.

```
n = int(text)
d = 0
while not ((n + d) % k == 0 or (n - d >= 0 and (n - d) % k == 0)):
    d += 1
answer d
```

It is correct by definition, since it checks distances in increasing order. It tries at most 5 values of `d` for `k = 9`, so the loop is short. The slow part is turning 10^5 digits into an integer and dividing it, which Python can do, but C++ and Java cannot without a big-number library. We use the brute force to check our real solution on random boards.

There is a second reason to avoid the conversion even in Python. Turning a string of `m` digits into an integer takes time that grows faster than `m`, because each new digit works on an ever larger number. Adding up `m` digits takes exactly `m` small steps. For 10^5 digits both are fast enough here, but the habit "do not convert what you do not need" pays off when the limits grow.

### Optimal

Read `N` as a string. Add up its digits. Take the sum modulo `k`. Answer `min(r, k - r)`.

```
for each board:
    read N as text, read k
    s = 0
    for each character ch of N: s += ch - '0'
    r = s % k
    print min(r, k - r)
```

**Proof.** We showed that `N mod k = s mod k` for `k = 3` and `k = 9`. And we showed that the closest multiple of `k` is either `r` steps down or `k - r` steps up. Any multiple further down is at least `r + k` steps away, and any multiple further up at least `2k - r`. So `min(r, k - r)` is the fewest steps.

**How big can `s` get?** At most 9 per digit, and at most 10^5 digits: `s ≤ 9 · 10^5`. That fits in an `int`. We still use a `long long` in C++ and a `long` in Java for `s`, because it costs nothing and protects us if the limits ever grow.

**How fast is it?** 1 pass over the digits: at most 10^5 additions over all boards.

**C++ details.** Read with `string num; cin >> num >> k;`. A `string` grows to fit 10^5 characters. Turn a character into its digit with `ch - '0'`; the character `'7'` has code 55, and `'0'` has code 48, so `'7' - '0'` is 7. Do not write `int(ch)` or `ch` alone: that gives the code 55, not the digit 7. Use `ios::sync_with_stdio(false)` and build the output in 1 string.

**Java details.** Read lines with `BufferedReader` and split them with `StringTokenizer`. Keep the number as a `String` and use `num.charAt(i) - '0'`. Never call `Long.parseLong` or `Integer.parseInt` on it. A `StreamTokenizer` would be a bad choice here: it reads numbers as `double`, and a 10^5-digit number becomes `Infinity`.

**Python and JavaScript.** In Python, `sum(int(ch) for ch in num)` works on the text directly, with no limit. In JavaScript, never write `Number(num)`: a `Number` keeps only about 15 or 16 correct digits, so a long number is rounded. Use `num.charCodeAt(i) - 48` for each digit. `BigInt(num)` would work too, but it is slower and not needed.

> **Note:** When a number arrives as a very long string, do not convert it. Ask which property you need, here the remainder modulo 3 or 9, and find a way to get it from the digits one by one.

## Writing The Solution

A checklist from the statement, before typing:

- Is `N` read as a string, in every language?
- Do we turn each character into a digit with `- '0'`?
- Do we print `min(r, k - r)`, and not only `k - r` or only `r`?
- Is there 1 line per board, with only the number on it?

[[code-tabs]]

All 5 versions read the number as text and never convert it to an integer type. The C version reads it into a `char` array of size 100005, which is enough for 10^5 digits and the closing zero byte.

## Testing / Reflection

Let us watch the code on sample 1: the 5 boards `15 3`, `100 9`, `7 9`, `22 3` and `5 3`.

[[visual:board-steps-dry-run]]

For 15, the digit sum is 6, the remainder modulo 3 is 0, so 0 steps. For 100, the sum is 1, so `r = 1` and `min(1, 8) = 1`. For 7, `r = 7` and `min(7, 2) = 2`. For 22, the sum is 4, `r = 1`, answer 1. For 5, `r = 2` and `min(2, 1) = 1`. The 5 answers match.

First, run the samples. They all pass with a `long long` too, so they prove nothing about the trap. Then check by hand some boards picked to break each wrong idea:

- `9223372036854775808 9`: 1 more than the largest `long long`. Its digit sum is 89, so `r = 8` and the answer is 1. A `long long` read fails here.
- `4 9`: `r = 4`, and `min(4, 5) = 4`. And `5 9`: `r = 5`, `min(5, 4) = 4`. These are the 2 values around the middle for `k = 9`.
- `100 9`: going down is 1 step, going up is 8. A program that only adds prints 8.
- A number with 5000 digits: Python's `int()` refuses it.

Then the stress test: the brute force against our solution on many random boards with 1 to 30 digits.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched. Note that boards with 19 to 30 digits are in this test on purpose: they are short enough for the brute force, and long enough to break a `long long`. When we put the `long long` program in place of `./ref`, it failed in the very first round.

For time, the largest input is 1 board of almost 10^5 digits. Every version finishes it in a few hundredths of a second: it is 1 addition per digit.

> **Note:** Test the exact boundary of the type you are afraid of. For `long long` that is 19 digits; for Python's `int()` it is 4301 digits; for a JavaScript `Number` it is 16 digits. A test just past each boundary catches the bug at once.

**Time complexity:** O(number of digits) per board, O(10^5) in total.

**Space complexity:** O(number of digits), to hold the text of 1 board.

Interesting observations:

- **The value is never needed.** We only need its remainder, and the remainder lives in the digit sum.
- **Each power of 10 is "a multiple of 9, plus 1".** That single fact is the whole proof, and it also tells us why the rule fails for 7.
- **2 directions, 1 formula.** `min(r, k - r)` covers going down and going up, and gives 0 when `r = 0`.

Common mistakes:

- Reading `N` into a `long long` or `long`, or into a `double`.
- Using the character code instead of the digit: `ch` instead of `ch - '0'`.
- Printing `k - r`, which is `k` instead of 0 when `r = 0`, and too large when going down is shorter.
- Using the digit-sum rule for a divisor other than 3 or 9.

**The trap this problem trains: reading a huge number as `long long`.** The samples have at most 18 digits, so `cin >> n` with a `long long` passes them all. A hidden board has 10^5 digits: in C++ the read fails and every later value is garbage, in Java `Long.parseLong` throws, and in Python `int()` refuses more than 4300 digits. Before every submit, compare the largest input with the type: if a value can have more than 18 digits, read it as a string and work digit by digit.

Related problems: `heavy-input-sum` in this chapter is also about the size of the input deciding how you read it, and `digit-root-steps` from earlier in S3 uses the same digit-sum tool, on numbers that still fit in 64 bits.

Interview follow-ups:

- **What if `k` can be any number up to 10^9?** The digit sum no longer works. Use Horner's rule on the text: `r = (r · 10 + d) mod k` for each digit `d`, left to right. `r · 10 + d` can reach about 10^10, so `r` must be a `long long`.
- **What if `k` is 2, 5 or 10?** Only the last digit matters, since 10 is a multiple of 2, 5 and 10. `N mod 10` is the last digit itself.
- **What if `k = 11`?** Every power of 10 is "a multiple of 11, plus 1 or minus 1", alternately. So take the digits from the right with signs +, -, +, -, and the alternating sum has the same remainder as `N` modulo 11.

**Read a giant number as text and get the remainder from its digits: for 3 and 9 the digit sum is enough, and `min(r, k - r)` picks the nearer multiple.**
