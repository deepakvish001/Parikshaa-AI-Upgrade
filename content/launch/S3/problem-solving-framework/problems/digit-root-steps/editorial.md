## Problem

**Given `q` numbers `x` up to 10^18, repeat "replace the number by the sum of its digits" until 1 digit is left. For each number, print how many replacements it took and the digit that is left.**

```
Input:
5
7
38
999
0
10

Output:
0 7
2 2
2 9
0 0
1 1
```

7 and 0 already have 1 digit, so they need 0 steps. 38 becomes 3 + 8 = 11, and 11 becomes 1 + 1 = 2: 2 steps. 999 becomes 27, and 27 becomes 9: 2 steps. 10 becomes 1 in 1 step.

## Understand The Problem

We solve this problem with the 4 steps of this chapter: understand, plan, code, check. Step 1 is to understand. No code yet. We restate the task, read every limit, and ask what the output looks like in the strange cases.

**Restate it.** Start with `x`. While the number has 2 or more digits, replace it by its digit sum and add 1 to a counter. When the loop ends, print the counter and the number.

Notice the word "while". The check comes **before** each step, not after it. That is exactly what decides the answer for 7: the check "does 7 have 2 or more digits?" fails at once, so the counter stays 0. The statement says the same thing in plain words: "He stops as soon as the slate shows 1 digit". A slate that starts with 1 digit needs no work.

> **Note:** A good restatement is close to pseudocode. "While it has 2 or more digits, replace it" already tells us to use a `while` loop and not a `do-while` loop. We will see in step 2 why that matters.

### Questions about the input

- How many numbers? **`1 ≤ q ≤ 50000`.** Each one is solved on its own.
- How big is `x`? **`0 ≤ x ≤ 10^18`.** That is past the `int` range, whose largest value is 2147483647. In C++ we need `long long`, in Java `long`. Both hold values up to about 9.22·10^18, so 10^18 fits. In JavaScript, 10^18 is past 2^53, the largest whole number a plain `number` stores exactly, so we must be careful there too.
- Can `x` be 0? **Yes.** 0 has 1 digit, so it needs 0 steps and the answer is `0 0`.

### Questions about the output

- What is on each line? **2 numbers:** the count of steps and the last digit.
- Can the last digit be 0? **Only for `x = 0`.** A positive number has a digit sum of at least 1, so it never turns into 0. We will prove a stronger fact in step 2.

Now we know the task. Let's make a plan.

## Coming Up With The Solution

Step 2 is the plan: examples by hand, edge cases, a brute force, and then observations.

**Example 1:** `38` → 11 → 2. The answer is `2 2`.

**Why this example?** It shows that 1 step is not always enough. After the first step the slate still has 2 digits, so the loop must run again.

**Example 2:** `999` → 27 → 9. The answer is `2 9`.

**Why this example?** The last digit is 9. Many people remember a "trick with 9" for digit sums, and the careless version of that trick gives 0 here. This example will catch it.

**Example 3:** `7` → nothing to do. The answer is `0 7`. And `0` → `0 0`.

**Why this example?** These are the numbers where the loop must not run at all. A loop that always makes at least 1 step prints `1 7`, which is wrong.

**Example 4:** `1999999999999` (a 1 and then 12 nines) → 109 → 10 → 1. The answer is `3 1`.

**Why this example?** It needs 3 steps. We will soon prove that 3 is the most any number up to 10^18 can need, and this is a number that really needs all 3.

**Edge cases from the limits:**

- `x = 0` and `x = 1` to `9`: 0 steps.
- `x = 10^18`: the largest input, digit sum 1, so `1 1`.
- `x = 2147483648`: just past the `int` range.
- Multiples of 9, like 9, 18, 81, 999: the last digit must be 9.
- 18 nines, `999999999999999999`: the largest digit sum, 162.

### Brute force

The brute force does exactly what the statement says. In Python it is easiest to keep the number as text:

```
s = x written as text
steps = 0
while length of s > 1:
    s = text of (sum of the digits of s)
    steps = steps + 1
print steps, s
```

It is clearly correct, because it is the statement written as code. But is it fast? That depends on a question we have not answered: **how many times can the loop run?** If a number could need a thousand steps, 50000 numbers would be slow. So the plan needs an observation.

### Optimal

**Observation 1: there are at most 3 steps.** Let's bound each step.

- `x ≤ 10^18` has at most 19 digits, and the only 19-digit number allowed is 10^18 itself, whose digit sum is 1. Every other `x` has at most 18 digits, each at most 9. So after step 1 the number is at most 9 · 18 = 162.
- A number from 10 to 162 has a digit sum of at most 18. The largest is 99, with 9 + 9 = 18. (159 gives 15, and 162 gives only 9.) So after step 2 the number is at most 18.
- A number from 10 to 18 has a digit sum from 1 to 9. So after step 3 there is surely 1 digit left.

**Which numbers really need 3 steps?** The bound is only useful if we also know it is reached, so that our tests can cover it. A number needs 3 steps when its first digit sum is 100 or more and the digit sum of that is 10 or more. The smallest such first sum is 109, because 109 gives 1 + 0 + 9 = 10, and 10 still has 2 digits. To reach a digit sum of 109 we need at least 13 digits, since 12 nines only make 108. That is why Example 4 has 13 digits: a 1 and 12 nines. Other first sums that lead to 3 steps are 118, 119, 127, 128 and so on, up to 159. Our generator has a mode that builds numbers with exactly these first sums, so the tests do not depend on luck to reach 3 steps.

So the loop runs at most 3 times, and each run reads at most 19 digits. For 50000 numbers that is a few million tiny operations. **The brute force is already fast.** The only things to fix are the type of `x` and the shape of the loop.

> **Note:** This is a common outcome of step 2. Sometimes the observation does not give a new algorithm; it proves that the simple one is good enough. Proving a small bound like "at most 3 steps" is as valuable as finding a formula.

**Observation 2: the last digit follows from x mod 9.** Here is a fact from school: a number and its digit sum leave the same remainder when divided by 9. Why? Write `x` with digits `d0, d1, d2, ...` from the right: `x = d0 + 10·d1 + 100·d2 + ...`. Each power of 10 is 1 more than a multiple of 9: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1. So `x = (d0 + d1 + d2 + ...) + (a multiple of 9)`. The digit sum and `x` differ by a multiple of 9.

So every step keeps the remainder mod 9. The last digit is a single digit with the same remainder as `x`:

- If `x = 0`, the last digit is 0.
- If `x > 0`, every number on the slate is positive, so the last digit is one of 1 to 9. Exactly 1 of those has the right remainder. Remainders 1 to 8 give the digits 1 to 8, and remainder 0 gives the digit 9.

A short way to write "remainder 0 gives 9, the rest give themselves" is `1 + (x - 1) % 9` for `x > 0`. Check it: for `x = 999`, `998 % 9 = 8`, and 1 + 8 = 9. For `x = 38`, `37 % 9 = 1`, and 1 + 1 = 2. Both match our hand work.

Our plan is therefore: count the steps with a `while` loop, and compute the last digit with the formula. The simulation also ends at that same digit, so the formula is a free check on the loop.

```
for each x:
    last = 0 if x == 0 else 1 + (x - 1) % 9
    y = x, steps = 0
    while y >= 10:
        y = digitSum(y)
        steps = steps + 1
    print steps, last
```

Each number costs O(D), where D ≤ 19 is the number of digits.

Now the wrong turns.

**Wrong turn 1: "the digital root is x mod 9".** Someone remembers the trick and writes the last digit as `x % 9`. **But this gives the wrong answer!** For 999 it prints `2 0` instead of `2 9`. A multiple of 9 has remainder 0, but the slate shows 9, because the slate never shows 0 for a positive number. The formula must map remainder 0 to 9: that is what `1 + (x - 1) % 9` does. And `x = 0` needs its own case, because `(0 - 1) % 9` is -1 in C++ and Java, which would give 0 by luck but for the wrong reason.

**Wrong turn 2: reading `x` into an `int`.** The code `int x; cin >> x;` looks harmless. **But this gives the wrong answer!** For 10^18, `cin` cannot store the value. It stores 2147483647, the largest `int`, and sets its fail flag. The first line becomes `3 1`, the answer for 2147483647, instead of `1 1`. Worse, once the fail flag is set, every later `cin >> x` does nothing, so the rest of the output is garbage. In Java, `Integer.parseInt("1000000000000000000")` throws a `NumberFormatException`, and the program crashes. The fix is `long long` in C++ and `Long.parseLong` in Java.

**Wrong turn 3: a `do-while` loop.** It feels natural to write "do a step, then check". **But this gives the wrong answer!** A `do-while` loop always runs at least once. For 7 it computes the digit sum 7, counts 1 step, and prints `1 7`. For 0 it prints `1 0`. Our restatement in step 1 already said "while", and this is why.

**C++.** Read `x` as `long long`. Write a small helper `digitSum(long long v)` that adds `v % 10` and divides by 10 until `v` is 0. Build the output in 1 string.

**Java.** `Long.parseLong` for `x`, a static helper `digitSum(long v)`, and a `StringBuilder` for the output.

**Python.** `int` has no size limit, so Python has no input trap here. The same helper and loop.

**JavaScript.** 10^18 is past 2^53, so `Number("999999999999999999")` is rounded and its digits change. Keep `x` as the string it was read as. The first step is then easy: add up the characters. The result is at most 162, a small number, and from there plain numbers are safe. The first digit sum also has the same remainder mod 9 as `x`, so the formula can use it.

## Writing The Solution

Step 3 is the code. A helper function keeps the main loop short and readable. Checks before typing:

- Is `x` read as `long long` (C++) or `long` (Java), and as a string in JavaScript?
- Is the loop a `while (y >= 10)`, so that 1-digit numbers make 0 steps?
- Is the last digit `0` for `x = 0`, and `1 + (x - 1) % 9` otherwise, never plain `x % 9`?
- Is every answer 2 numbers on 1 line, and is the output printed once?

[[code-tabs]]

The C++ and Java versions are the same lines with different type names. The helper `digitSum` is the only place that touches single digits, so a bug there would show up in every test, which makes it easy to find.

## Testing / Reflection

Step 4 is the check. Let's run sample 1 and watch the slate.

[[visual:slate-dry-run]]

7 is already 1 digit: the loop does not start, and the line is `0 7`. 38 goes to 11 in step 1 and to 2 in step 2: the line is `2 2`. 999 goes to 27 and then to 9: `2 9`. For 999 the formula says `1 + 998 % 9 = 9`, the same digit the loop reached. 0 gives `0 0`. 10 goes to 1 in 1 step: `1 1`.

Next, the edge cases from step 2, by hand:

- `10^18`: digit sum 1, so `1 1`. The formula: `(10^18 - 1) % 9` is 0 (the number 999...9 with 18 nines), so the digit is 1.
- `2147483648`: digits add up to 47, then 11, then 2: `3 2`. An `int` reader would fail here.
- `9`, `18`, `81`: 0 steps for 9, 1 step for 18 and 81. The digit is 9 every time.
- 18 nines: 162, then 9: `2 9`.
- 13 nines, `9999999999999`: 117, then 9: `2 9`.

A quick way to catch each wrong turn on your own machine, before any judge sees your code: type 4 lines by hand, `3`, `7`, `999` and `1000000000000000000`. The correct output is `0 7`, `2 9` and `1 1`. A `do-while` loop breaks the first line, `x % 9` breaks the second, and an `int` reader breaks the third. 3 numbers, 3 bugs: this is what a good edge-case list from step 2 buys you.

### A tiny stress test

The brute force works on text, and our solution works on numbers with a formula. They share no code, which is what makes a stress test useful:

```
for t in $(seq 1 300); do
  echo "$t 20 mixed" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

The `mixed` mode mixes small numbers, multiples of 9, huge numbers and numbers that need 3 steps, so each of the 3 wrong turns fails within the first few rounds.

> **Note:** When a stress test finds a difference, shrink it. Delete lines from `in.txt` until 1 number is left that still differs. 1 number like `999` or `7` tells you the bug at once.

**Time complexity:** O(q · D) with D ≤ 19 digits: at most 3 steps, each over at most 19 digits.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A bound can be the whole solution.** Proving "at most 3 steps" turned a worry into a simple loop.
- **Mod 9 is invisible in the statement.** Nothing in the problem mentions 9, yet the fact that 10 is 1 more than 9 decides the last digit.
- **The slate never shows 0 for a positive number,** which is why remainder 0 means digit 9.

How we tested it:

- The text-based brute force checked every sample, edge and small random test.
- Multiples of 9 catch `x % 9`.
- Numbers from 10^17 to 10^18 catch an `int` reader.
- The 1-digit numbers 0 to 9, in an output test of their own, catch the `do-while` loop.

Common mistakes:

- `x % 9` as the last digit.
- `int x` in C++ or `Integer.parseInt` in Java.
- A `do-while` loop, or a `for` loop that always runs once.
- In JavaScript, `Number(x)` for a 19-digit `x`.

Related problems in this chapter: `second-best-score` (another problem where the strange cases, like ties, decide the answer) and `mirror-string-fix` (another problem where an odd case, the middle letter, needs its own rule).

Interview follow-ups:

- **What if `x` has up to 10^5 digits?** Read it as a string. The first digit sum is at most 9·10^5, a small number, and after that it is the same loop. The last digit still follows from the digit sum mod 9.
- **What if we must answer in O(1) per number?** The last digit is O(1) with the formula. The step count needs the digit sum once, which reads every digit, so O(D) is the best possible for the steps.
- **What if the base is 16 instead of 10?** The same proof works with 15 instead of 9, because 16 is 1 more than 15: the last hex digit is `1 + (x - 1) % 15` for `x > 0`.
- **What if we must count, among all `x` from 1 to `N`, how many end at the digit 7?** The last digits repeat in a cycle of 9: 1, 2, ..., 9, 1, 2, ... So the count is `N / 9`, plus 1 if `N % 9` is 7 or more. No loop over the numbers is needed.

**Revision card:** read `x` as a 64-bit number, run `while (y >= 10) { y = digitSum(y); steps++; }` (at most 3 steps), and print the last digit as 0 for `x = 0` and `1 + (x - 1) % 9` otherwise. Never `x % 9`, never `int`, never `do-while`.

**Bound the steps first: a proof of "at most 3" turns the plain simulation into the fast solution.**
