## Problem

**A program needs `c` simple operations and the lab machine does `s` operations in 1 second. Time is counted in whole seconds, and a part of a second counts as a full second. For each program, print the number of seconds it holds the machine.**

```
Input:
3
250000000 100000000
100000000 100000000
1 1000000000

Output:
3
1
1
```

The first program needs 2.5 seconds of work, so it holds the machine for 3 seconds. The second needs exactly 1 second. The third needs a tiny part of a second, and that still counts as 1.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** This problem is the lesson's rule of thumb turned into code. A judge machine does about 10^8 simple operations per second, so a program with 10^10 operations needs about 100 seconds. Here the speed `s` is given, and you do the same division.

Break the statement into parts:

- **`c` operations at `s` per second.** The exact time is the fraction c / s.
- **Whole seconds, rounded up.** 2.5 becomes 3, and 2 stays 2. This is called the ceiling of c / s.
- **`t` programs.** One answer per line.

The shape of the solution, before we know it:

```
seconds(c, s) -> smallest whole k with k * s >= c
```

### Questions about the input

- Can `c` be smaller than `s`? **Yes.** The answer is then 1, because `c` is at least 1.
- How large can `c` be? **Up to 10^18.** That does not fit in a 32-bit `int`.
- How large can `s` be? **Up to 10^9.** That fits in an `int`, but only just.
- How many programs? **Up to 10^4.**

### Questions about the output

- What is the largest answer? **10^18**, when c = 10^18 and s = 1.
- What is the smallest? **1.** Every program has at least 1 operation.
- Is the answer always a whole number? **Yes.** We round up, never print a fraction.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `c = 12, s = 4` → 12 / 4 = 3 exactly → 3.

**Why this example?** Nothing is left over. A formula that always adds 1 prints 4 here and is wrong.

**Example 2:** `c = 13, s = 4` → 3 full seconds do 12 operations, 1 is left → 4.

**Why this example?** Only 1 operation is left over, but it still needs its own second. This is where plain division fails.

**Example 3:** `c = 5, s = 100` → 0 full seconds, 5 operations left → 1.

**Why this example?** `c` is smaller than `s`. Plain division gives 0, but the program does run, so the answer is 1.

**Example 4:** `c = 999999999999999999, s = 1` → 999999999999999999.

**Why this example?** It has 18 nines. A `double` cannot store this number exactly, so any solution that goes through floating point breaks here.

Observations:

- Integer division c / s gives the **full seconds**. The remainder c % s tells us if a part of a second is left.
- If the remainder is 0, the answer is c / s. Otherwise it is c / s + 1.
- Each program needs only 2 or 3 arithmetic operations. That is O(1) per program.

### Brute force

Simulate the clock: start at 0 operations done, add `s` every second, and stop when `c` is reached.

```
done = 0, seconds = 0
while done < c:
    done = done + s
    seconds = seconds + 1
print seconds
```

It is correct, but count its steps first. The loop runs once per second of the answer, so up to c / s times. With c = 10^18 and s = 1 that is 10^18 turns. At 10^8 operations per second, that is 10^10 seconds, more than 300 years. With 10^4 programs it is even worse.

> **Note:** Read the constraints before you pick the idea. c ≤ 10^18 rules out anything that walks step by step up to `c`. The lesson's table says: values near 10^18 need O(1) or O(log n). Here O(1) is easy.

### Optimal

Use integer division and the remainder:

```
full = c / s
if c % s > 0:
    full = full + 1
print full
```

A shorter form is `(c + s - 1) / s`. Why does it work? Adding s − 1 pushes `c` past the next multiple of `s` exactly when there is a remainder. For c = 12, s = 4: (12 + 3) / 4 = 15 / 4 = 3. For c = 13, s = 4: (13 + 3) / 4 = 16 / 4 = 4. In C++ and Java, c + s − 1 is at most 10^18 + 10^9, which still fits in a 64-bit type, so this form is also safe here.

The tempting wrong turn is to let the language round up for you: `ceil((double)c / s)` in C++ or `Math.ceil((double) c / s)` in Java. **But this gives the wrong answer!** A `double` keeps about 15 to 16 digits. Any whole number above 2^53, which is about 9 · 10^15, may be stored as a nearby number. For c = 999999999999999999 and s = 1, the `double` holds 10^18, and the program prints 1000000000000000000. The division is already wrong before `ceil` even starts.

> **Note:** Never use floating point for an exact whole-number answer. Integer division and `%` are exact for every value that fits in the type.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Are `c` and `s` read as **64-bit** (`long long` in C++, `long` in Java)? In Java, `Integer.parseInt` throws on a value like 10^18, and the program crashes.
- In Java, do not read the numbers with `StreamTokenizer`: it stores them as `double` and loses the last digits. Parse the text with `Long.parseLong`.
- In JavaScript, use `BigInt`, since 10^18 is above 2^53.
- Is there **no** `double` anywhere in the calculation?
- Is the output built in one string and printed once? With 10^4 lines, `endl` in C++ is slow.

[[code-tabs]]

> **Note:** The code splits the answer into full seconds and the remainder. That makes each step easy to see in the dry run below.

## Testing / Reflection

Let's run the code on three programs and watch the full seconds and the remainder.

[[visual:seconds-dry-run]]

For 10 operations at 4 per second, 2 full seconds do 8 and 2 are left, so the answer is 3. For 12 at 4, nothing is left, so it stays 3. For 5 at 100, there are 0 full seconds and 5 left, so the answer is 1.

**Time complexity:** O(1) per program, O(t) in all, which is at most 10^4 short calculations. The clock loop was O(c / s) per program, up to 10^18 steps.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The answer can be huge while the work stays tiny.** 10^18 seconds is printed after 3 operations.
- **The 10^8 rule is this same division.** If a solution does 2 · 10^9 operations and the machine does 10^8 per second, it needs 20 seconds. That is how you know a solution will TLE before you write it.
- **Rounding up is a pattern you will meet often.** How many buses for n students, how many pages for n lines, how many blocks of size k cover an array: all are (n + k − 1) / k.

How we tested it:

- Tests where `c` is a multiple of `s`, one more than a multiple, and one less.
- Tests where `c` is smaller than `s`, so the answer is 1.
- Many values of `c` near 10^18 with a small `s`: they break `double` and any `int`.

Common mistakes:

- Plain division `c / s`, which drops the part of a second.
- Rounding up with `double` and `ceil`.
- Reading `c` as `int`.

Related problems in this chapter: `test-case-budget` (add up the operations of many tests and compare them with 10^8) and `many-small-tests` (where the sum over test cases decides the speed).

Interview follow-ups:

- What if the machine needed a fixed start-up time of `w` seconds? Then the answer is w plus the same ceiling.
- What if `c` could reach 10^19? Then it no longer fits in a signed 64-bit type, whose largest value is about 9.2 · 10^18. In C++ use `unsigned long long`, which goes up to about 1.8 · 10^19. In Java use `BigInteger`, or `Long.divideUnsigned` and `Long.remainderUnsigned`.

**Revision card:** seconds = c / s, plus 1 if c % s > 0; or (c + s − 1) / s in 64-bit; never `ceil` on a `double` above 2^53.

**Divide the work by the speed, round up, and you know the time before you run a single line.**
