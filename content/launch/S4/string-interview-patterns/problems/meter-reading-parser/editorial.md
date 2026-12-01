## Problem

**Each slip line is read by a fixed rule: skip the leading spaces, read at most 1 sign (`+` or `-`), read the digits in a row until the first non-digit, use 0 if there were no digits, and clamp the result to the 32-bit range `[-2147483648, 2147483647]`. Print the reading of every line.**

```
Input:
4
   +0045 kWh
-12.5
kWh 77
- 8

Output:
45
-12
0
0
```

Line 1 skips 3 spaces, reads the sign `+`, reads `0045` and stops at the space: `45`. Line 2 reads `-`, then `12`, and stops at the dot: `-12`. Line 3 starts with `k`, which is neither a sign nor a digit, so nothing is read: `0`. Line 4 reads the sign `-`, but the next character is a space, not a digit: `0`.

## Understand The Problem

This is the classic "string to integer" parser, with the edges made sharp on purpose. Every step of the rule is simple. The difficulty is that each step has a way to go wrong, and the last step, the clamp, hides a real trap: **the number can be far too big to hold before you clamp it.**

Let's restate the rule as a small machine that walks an index `i` through the line:

1. **Spaces.** While `line[i]` is a space, move `i` forward. Only spaces at the start are skipped.
2. **Sign.** If `line[i]` is `+` or `-`, remember the sign and move `i` forward once. Only 1 sign is ever read.
3. **Digits.** While `line[i]` is a digit, add it to the number and move `i` forward. The first non-digit ends the number, and the rest of the line is ignored.
4. **Result.** No digits means 0. Otherwise sign times the number, clamped to the 32-bit range.

A few readings, to make the rule concrete:

| slip line | what happens | reading |
|---|---|---|
| `   +0045 kWh` | 3 spaces, `+`, digits `0045`, stop at space | `45` |
| `-12.5` | `-`, digits `12`, stop at `.` | `-12` |
| `kWh 77` | `k` is not a space, sign or digit | `0` |
| `- 8` | `-`, then a space: no digits | `0` |
| `+-5` | `+`, then `-` is not a digit | `0` |
| `  +7 8` | 2 spaces, `+`, digit `7`, stop at space | `7` |
| `99999999999` | 11 digits, above `2147483647` | `2147483647` |

> **Note:** The spaces are skipped **only at the start**. Once the sign or the first digit has been read, a space is just another non-digit, and it stops the reading. `12 34` reads as `12`, not `1234`. That is also why the input must be read **line by line**: a word-by-word reader would split `  +7 8` into `+7` and `8` and lose the line structure.

The shape of the solution:

```
read n -> for each line: walk i past spaces, sign, digits -> clamp -> print
```

### Questions about the input

- How do I read a slip? **As a whole line.** `getline` in C++, `BufferedReader.readLine` in Java, splitting all input on `"\n"` in Python and JavaScript. After reading `n` with `cin >> n` in C++, the rest of the first line is still waiting, so call `getline` once to throw it away.
- Which characters can a line have? **Spaces and printable ASCII from `!` to `~`.** Digits, letters, `+`, `-`, `.`, `,`, `#` and so on.
- Can a line be empty, or end with a space? **No.** Every line has at least 1 character and its last character is not a space. Spaces at the end would never change a reading anyway.
- How many digits can a line have? **As many as fit in the input: up to about `8 · 10^5`.** That is the key fact of this problem. No built-in integer type can hold such a number.
- Can there be 2 signs? **Yes, in the text.** `+-5` and `--1` appear. The rule reads only 1 sign, and the second one is a non-digit that ends the reading with no digits.

### Questions about the output

- What range can a reading have? **From `-2147483648` to `2147483647`.** Note the two limits are not mirror images: there is one more negative value than positive.
- What about `-0`? **It is `0`.** Printing `-0` would be wrong. In C++, Java and Python an integer 0 has no sign, so `-1 * 0` prints as `0`. In JavaScript `-1 * 0` is `-0`, but `String(-0)` is `"0"`, so it also prints as `0`.
- How many lines? **Exactly `n`, one reading per slip line.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand, each one picked to break a different careless version.

**Example 1:** Sample 1: `   +0045 kWh`, `-12.5`, `kWh 77`, `- 8` → `45`, `-12`, `0`, `0`.

**Why this example?** It has every part of the rule once: leading spaces, a `+`, leading zeros, a stop at a space, a stop at a dot, a line that is not a number at all, and a sign followed by a space. A solution that drops all spaces reads `- 8` as `-8`. A solution that searches for the first digit anywhere in the line reads `kWh 77` as `77`.

**Example 2:** `99999999999`, `-2147483648`, `  -000000000002147483649xyz` → `2147483647`, `-2147483648`, `-2147483648`.

**Why this example?** It is all about the clamp. The first line is above the top. The second is exactly the bottom and must stay as it is. The third has 11 leading zeros, so it is 21 digits long, yet its value is only 1 below the bottom. Counting digits to decide "too big" gets it wrong; only the value matters.

**Example 3:** `+-5`, `-0`, `  +7 8`, `007` → `0`, `0`, `7`, `7`.

**Why this example?** `+-5` checks that only 1 sign is read. `-0` checks that we print `0`, not `-0`. `  +7 8` checks that a space after the digits stops the number. `007` checks leading zeros without a sign.

**Example 4:** `18446744073709551616` → `2147483647`.

**Why this example?** This is `2^64`. If you build the number in a 64-bit unsigned type it wraps to exactly 0; in a signed 64-bit type it wraps too, and the clamp then sees a wrong value. The right answer is simply the top limit. This one example kills every "read it all into a `long`, then clamp" solution.

Let's run Example 1, line 1 by hand from index 0. The line is `   +0045 kWh`.

- Indexes 0, 1, 2 are spaces: skip them. Now `i = 3`.
- `line[3] = '+'`: the sign is `+1`. Now `i = 4`.
- `line[4] = '0'`: value `= 0 * 10 + 0 = 0`. `i = 5`.
- `line[5] = '0'`: value `= 0`. `i = 6`.
- `line[6] = '4'`: value `= 0 * 10 + 4 = 4`. `i = 7`.
- `line[7] = '5'`: value `= 4 * 10 + 5 = 45`. `i = 8`.
- `line[8] = ' '`: not a digit, stop. The reading is `+1 * 45 = 45`, inside the range.

Observations:

- **The rule is a left-to-right walk with 3 phases**: spaces, sign, digits. Each phase moves the same index forward, and no phase looks back.
- **The rest of the line after the digits never matters.** We can stop reading the line as soon as a non-digit shows up.
- **Leading zeros do not change the value**, and the formula `value * 10 + digit` handles them by itself: `0 * 10 + 0` stays 0.
- **Once the value passes `2^31`, the answer is fixed.** For a positive reading it is `2147483647`; for a negative one it is `-2147483648`. More digits can only make the value bigger, never smaller. So we can stop reading.

**A wrong turn first.** "Just build the number in a `long` and clamp at the end." It works on samples 1, 2 and 3: `99999999999` has 11 digits and fits easily in a `long`, which holds up to about `9.2 · 10^18`. Then a slip with 25 digits comes in. The `long` overflows on the 19th or 20th digit. In Java and in practice in C++, it wraps around: the bits that do not fit are dropped, and what remains can be any value, often a negative one. The clamp then sees, say, `-3 · 10^18` and prints `-2147483648` for a positive reading. **But this gives the wrong answer!** **Lesson: a clamp at the end cannot fix an overflow that already happened in the middle. The check must happen while the number is being built.** In C++ it is even worse: signed overflow is undefined behaviour, so the compiler is allowed to assume it never happens.

**A second wrong turn.** "The range is `±2147483647`." Someone writes `if (value > MAX) value = MAX;` and then applies the sign, so negative readings stop at `-2147483647`. Sample 2 has `-2147483648`, which is a perfectly valid 32-bit value, and it comes out as `-2147483647`. **But this gives the wrong answer!** **Lesson: the 32-bit range is not symmetric. It runs from `-2^31` to `2^31 - 1`. Clamp the signed result against both limits separately.**

**A third wrong turn.** "Remove the spaces, then parse." `line.replace(" ", "")` makes `- 8` into `-8` and `12 34` into `1234`. **But this gives the wrong answer!** The rule only skips spaces at the start. **Lesson: when a rule says "at the start", move an index; do not edit the whole string.**

### Brute force

The plainest correct idea treats the number as exact. Walk past the spaces, take the sign and all the digits as a piece of text, turn that text into an exact big number, and clamp it:

```
s = line without its leading spaces
sign_and_digits = optional sign, then all digits in a row
if there are no digits: reading = 0
else: reading = clamp(BigNumber(sign_and_digits))
```

In Java this is `new BigInteger(text)` and a `compareTo` with the 2 limits. In Python it is `int(text)`, because Python integers are unbounded. It is correct, because the big number is the true value and the clamp is done once, on the true value.

How slow is it? Turning a string of `d` digits into a big number costs about `d^2` steps with the usual method: each new block of digits multiplies the whole number built so far by a power of 10, and that number keeps growing. A slip of `8 · 10^5` digits makes about `10^10` small operations. Our Java version of this brute force takes about 20 seconds on such a slip, against a 2 second limit. In Python, `int(text)` on a string longer than 4300 digits is even refused by default in recent versions, with a `ValueError`, exactly to stop this slow conversion. It is a fine checker for short lines.

Where is the waste? We build a gigantic exact number, and then throw almost all of it away with the clamp. Once the value passes `2^31`, the answer is already known. Every digit after that point is wasted work.

### Optimal

Walk an index `i` through the line, in 3 phases, and keep the value in a 64-bit integer with an **early stop**.

1. Skip spaces: `while i < len and line[i] == ' ': i++`.
2. Sign: if `line[i]` is `+` or `-`, set `sign` to `+1` or `-1` and do `i++`.
3. Digits: `while i < len and line[i]` is a digit:
   - `value = value * 10 + digit`
   - if `value > 2147483648`, stop: the reading is decided.
   - `i++`
4. `ans = clamp(sign * value, -2147483648, 2147483647)`.

Why stop at `value > 2147483648` and not at `value > 2147483647`? Because `2147483648` with a minus sign is `-2147483648`, which is allowed and must be printed as it is. Stopping when `value` passes `2147483648` keeps that case exact. Every value we stop at is above both limits in size, so the clamp sends it to the right end.

Why does the value never overflow a 64-bit integer? Before the update, `value ≤ 2147483648` (otherwise we would have stopped). After the update, `value ≤ 2147483648 · 10 + 9`, about `2.1 · 10^10`, far below the 64-bit limit of about `9.2 · 10^18`. So the check runs before anything can wrap.

Let's walk Example 2, line 1, `99999999999`:

| digit | value after the update | stop? |
|---|---|---|
| 1st 9 | 9 | no |
| ... | ... | no |
| 9th 9 | 999999999 | no |
| 10th 9 | 9999999999 | yes, `> 2147483648` |

We read 10 of the 11 digits and stop. The clamp turns `+9999999999` into `2147483647`.

And line 3, `  -000000000002147483649xyz`: skip 2 spaces, sign `-1`, then 11 zeros keep `value = 0`, then the digits of `2147483649` build the value up to exactly `2147483649`, which is `> 2147483648`, so we stop there. `-1 · 2147483649` clamps to `-2147483648`. The 11 leading zeros cost nothing, and counting digits would have been wrong: 21 digits, but a value just 1 past the limit.

Sample 3 is worth a run too, because its lines are short but each one tests a different phase. `+-5`: no spaces, the sign is `+`, and then `line[1] = '-'` is not a digit, so the digit loop does not run even once; `value = 0` and the reading is `0`. `-0`: the sign is `-1`, the digit `0` gives `value = 0`, and `-1 · 0 = 0`. `  +7 8`: 2 spaces, the sign `+`, the digit `7`, then `line[4] = ' '` stops the loop; the `8` is never looked at. `007`: no sign, so `sign` stays `+1`, and the digits give `0`, `0`, `7`. In all 4 lines the loop body runs at most 3 times, and the index never moves backwards.

**C++.**

```cpp
size_t i = 0;
while (i < line.size() && line[i] == ' ') i++;   // skip the leading spaces
long long sign = 1;
if (i < line.size() && (line[i] == '+' || line[i] == '-')) {
    if (line[i] == '-') sign = -1;
    i++;
}
long long value = 0;
while (i < line.size() && line[i] >= '0' && line[i] <= '9') {
    value = value * 10 + (line[i] - '0');
    if (value > 2147483648LL) break;   // already past every 32-bit value: the reading is clamped
    i++;
}
long long ans = max(LOW, min(HIGH, sign * value));
```

`LOW` and `HIGH` are `long long` constants `-2147483648LL` and `2147483647LL`. Writing `-2147483648` without the `LL` is a famous C++ trap: the literal `2147483648` does not fit in an `int`, so its type becomes `long` or `long long` depending on the platform, and the minus sign is applied after. With `LL` everywhere, there is no doubt. `line[i] >= '0' && line[i] <= '9'` is a safe digit test. `isdigit` also works, but it must be given an `unsigned char`.

**Java.**

```java
int i = 0;
while (i < line.length() && line.charAt(i) == ' ') i++;   // skip the leading spaces
long sign = 1;
if (i < line.length() && (line.charAt(i) == '+' || line.charAt(i) == '-')) {
    if (line.charAt(i) == '-') sign = -1;
    i++;
}
long value = 0;
while (i < line.length() && line.charAt(i) >= '0' && line.charAt(i) <= '9') {
    value = value * 10 + (line.charAt(i) - '0');
    if (value > 2147483648L) break;   // already past every 32-bit value: the reading is clamped
    i++;
}
long ans = Math.max(LOW, Math.min(HIGH, sign * value));
```

`Integer.parseInt` is not an option here: it refuses `+0045 kWh` with a `NumberFormatException`, and it throws on any value outside the `int` range instead of clamping. `Long.parseLong` has the same problems and also fails beyond 19 digits. A hand-written loop is both simpler and correct.

**Why is it correct?** The 3 phases follow the rule step for step, so the index stops exactly where the rule stops. If the digit loop ends without the early stop, `value` is exactly the number the digits make, and the clamp gives the right reading. If the early stop fires, the true number is at least `value`, which is already more than `2147483648`, so the true reading is the top limit (for `+`) or the bottom limit (for `-`). Clamping `sign * value` gives exactly that limit, because `value` is also beyond the limit.

**Can we do it in `int` only?** Yes, with a check before each update: if `value > (2147483647 - digit) / 10`, the next step would overflow, so stop. That is how you would write it when no wider type exists. Here a 64-bit type is free, so we keep the check simple.

**The same check with `int` only, worked out.** Suppose the value so far is `214748364` and the next digit is `8`. The test `value > (2147483647 - 8) / 10` is `214748364 > 214748363`, which is true, so the next step would pass `2147483647` and we stop before multiplying. With the digit `7` the test is `214748364 > 214748364`, false, so we may take the step and get exactly `2147483647`. This is the version to write in C or in an interview that forbids wider types; it is the same early stop, moved 1 step earlier so that nothing ever overflows.

## Writing The Solution

The logic is short; the traps are in reading the input and in the exact limits. Sanity checks:

- Is each slip read as a **whole line**, spaces included?
- In C++, is the rest of the first line thrown away with one `getline` after `cin >> n`?
- Are spaces skipped **only before** the sign and digits?
- Is **at most 1** sign read?
- Does the digit loop stop at the first non-digit?
- Is the value 64-bit, and does the loop stop once `value > 2147483648`?
- Is the result clamped to `[-2147483648, 2147483647]`, with the bottom limit allowed?
- Is 0 printed as `0`, never `-0`?

**About the input size.** The input has up to `8 · 10^5` characters and up to `10^5` lines. In C++, `getline` with `ios::sync_with_stdio(false)` is fast enough. In Java, `BufferedReader.readLine` reads a line of `8 · 10^5` characters with no trouble. Collect all answers in 1 output string and print it once.

**Why not `stoi`, `stol` or `atoi`?** In C++, `stoi` skips leading whitespace and reads a sign and digits, which looks perfect, but it **throws** `out_of_range` on a big value instead of clamping, and `atoi` has undefined behaviour on overflow. The library parsers are made for valid numbers; a slip is not a valid number. Write the loop.

**Test it against the brute force.** Make random lines from a small alphabet: space, `+`, `-`, digits, a letter, a dot. Add lines with 15 to 40 digits, and lines near the limits like `2147483648` and `-2147483649`. Compare your parser with the exact big-number brute force on thousands of such lines. That finds the symmetric clamp, the dropped spaces and the 64-bit wrap within seconds. It does not find the slow big-number conversion, because short lines are fast; that needs a slip of hundreds of thousands of digits, and the hidden tests have one.

[[code-tabs]]

The C++, Java and Python versions match line for line: read `n`, then for each line move `i` past the spaces and the sign, build `value` with the early stop, clamp, and append the answer. The C version reads the whole input into a buffer and walks a pointer through it, line by line, skipping to the next `'\n'` after each reading. The JavaScript version splits the input on `"\n"`; plain numbers are exact up to `2^53`, and the early stop keeps `value` far below that.

## Testing / Reflection

Let's run the Python code on Sample 1 and watch each digit join the value, and each line get its reading.

[[visual:meter-slip-dry-run]]

Line 1 builds the value `0`, `0`, `4`, `45`, and the reading is `45`. Line 2 builds `1`, `12`, and with the sign `-` the reading is `-12`. Lines 3 and 4 read no digits, so both readings are `0`.

**Time complexity:** O(L), where L is the total number of characters in the input. Each character is looked at once at most, and the digit loop of a line stops after at most about 10 significant digits (plus any leading zeros). The big-number brute force is O(d^2) for a line of d digits: about `10^10` steps for 1 slip of `8 · 10^5` digits.

**Space complexity:** O(1) beyond the current line and the output: a few integers per line.

Interesting observations:

- **A clamp is a decision you can make early.** As soon as the value passes the limit, no later digit can bring it back. Stopping there is both faster and safer.
- **Overflow checks belong inside the loop.** Any check after the loop is too late, because the damage already happened.
- **The 32-bit range is lopsided.** `-2147483648` exists, `2147483648` does not. Every parser has to treat the bottom limit with care.
- **"Skip spaces" means "at the start".** Moving an index respects that; editing the whole string does not.
- **Library parsers have different rules.** `Integer.parseInt`, `stoi`, `atoi` and Python's `int` each treat signs, spaces, junk and overflow in their own way. When the rule is yours, write the loop yourself.

How we tested it:

- The brute force, with an exact big number, checked every small test.
- Lines just inside and just outside both limits, like `2147483647`, `2147483648`, `-2147483648` and `-2147483649`, catch an off-by-one in the clamp and the symmetric clamp.
- `2^63` and `2^64` as text, and random readings of 10 to 40 digits, catch a 64-bit value that wraps before the clamp.
- Lines with spaces after the sign or between digits catch dropping all spaces.
- `+-5`, `--1`, `.5` and letters first catch reading 2 signs or searching for the first digit.
- Readings with 260000 leading zeros check that the value, not the digit count, decides the clamp.
- A slip of `8 · 10^5` digits catches the slow exact big number.
- A slip with about 8 · 10^5 leading spaces checks that skipping spaces is linear.

Common mistakes:

- Clamping after the loop, so a long reading overflows first.
- Clamping negatives at `-2147483647`.
- Removing every space, or splitting the line into words.
- Reading the slips with a word-by-word reader, which drops the spaces.
- Accepting a second sign, or a sign after spaces after a sign.
- Using `stoi`, `Integer.parseInt` or `atoi`, which throw or misbehave instead of clamping.
- Printing `-0`.

Related problems in this chapter: `ration-card-number-check` (decide whether a token is a valid 32-bit integer written plainly, the strict cousin of this parser), `ledger-line-number-sum` (find and add up the integer tokens of a line) and `bill-expression-total` (parse numbers and operators of an expression in 1 pass).

Interview follow-ups:

- **What if there is no 64-bit type?** Check before each step: if `value > (2147483647 - d) / 10`, the next step would overflow; stop and clamp. For the negative side, build the value as a negative number instead, because `-2147483648` has no positive twin in 32 bits.
- **What if the reading may have a decimal part, like `3.99`?** Read the digits after the dot into a second number and its digit count, then decide how to round. Money is usually kept as an integer number of paise to avoid floating point.
- **What if tabs and other whitespace should also be skipped?** Replace the test `line[i] == ' '` with a small whitespace check. Only phase 1 changes.
- **What if the number is in base 16, like `0x1F`?** After the sign, check for `0x`, then accept `0-9`, `a-f`, `A-F` and use `value * 16 + digit`. The early stop works the same way.
- **How would you report errors instead of returning 0?** Return a pair: the value and a flag that says whether any digits were read, so the caller can tell `0` from "no number".

**Revision card:** walk 1 index: skip leading spaces, read 1 optional sign, then `value = value * 10 + d` in 64 bits, stopping once `value > 2^31`; clamp `sign * value` to `[-2^31, 2^31 - 1]`; O(L).

**When a number can be longer than any type, decide the clamp while you read, not after.**
