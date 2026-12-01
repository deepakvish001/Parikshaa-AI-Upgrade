## Problem

**Given `n` readings, each any 32-bit signed integer, print the position of the reading with the largest absolute value (the earliest one on a tie), the reading itself, and its absolute value.**

```
Input:
4
2147483647 -2147483648 5 -2147483647

Output:
2 -2147483648 2147483648
```

-2147483648 is 2147483648 away from 0. That is 1 more than 2147483647, the biggest positive 32-bit value. So reading 2 is the strongest spike, and its absolute value, 2147483648, is a number that a 32-bit `int` cannot hold.

## Understand The Problem

Let's not jump to code. A running maximum is the first loop anyone learns. This problem is about the 1 value where the usual loop breaks. Let's read the statement slowly and pull out every fact.

Break the statement into parts:

- **The readings are 32-bit signed integers.** Any value from -2147483648 to 2147483647 can appear, and the statement says the most negative one really does appear.
- **"Strongest" means "furthest from 0".** So we compare absolute values: -40 and 40 are equally strong.
- **A tie goes to the earliest reading.** If 2 readings are equally far from 0, the one with the smaller position wins.
- **The output has 3 numbers.** The position, counting from 1, the reading as it was written, and its absolute value.
- **The absolute value can be 2147483648.** The constraints say it plainly: it does not fit in a 32-bit signed integer.

The shape of the solution, before we know it:

```
read n and the readings -> 1 pass keeping the best (position, reading, absolute value) -> print the 3 numbers
```

> **Note:** This chapter is about language traps. The loop here is as simple as loops get. The tempting wrong solutions do not fail on the loop. They fail on 1 single value, -2147483648, where taking the absolute value of an `int` is not safe in C++ or Java.

### Questions about the input

- How many readings? **Up to 8 · 10^4.** Any O(n) pass is instant. Even reading the input dominates the time.
- How big are the readings? **The whole 32-bit range.** Each reading fits in an `int`. Its absolute value fits in an `int` for every reading except 1: -2147483648.
- Why is that 1 value special? A 32-bit signed `int` holds 2^32 values: 2^31 negative ones, 0, and 2^31 - 1 positive ones. There is 1 more negative value than positive ones. So -2147483648 has no positive partner inside `int`.

### Why the range is lopsided

An `int` stores a value in 32 bits using a scheme called two's complement. The top bit has the weight -2^31 instead of +2^31, and the other 31 bits have their usual positive weights. So the smallest value is the top bit alone: -2^31 = -2147483648. The largest is every bit except the top one: 2^31 - 1 = 2147483647. To negate a value, the machine flips every bit and adds 1. Try it on -2147483648: flipping gives 2147483647, and adding 1 wraps back to -2147483648. The value is its own negation. That is the whole story behind every wrong answer below.

### Questions about the output

- Which position for a tie? **The smallest.** In sample 1, -40 at position 2 beats 40 at position 4.
- In what type do we print the absolute value? **A 64-bit type.** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `12 -40 7 40 -3 25` → `2 -40 40`.

**Why this example?** It has a tie between -40 and 40, and the earlier one is the negative one. A program that moves the best on a tie, or that forgets the sign, prints `4 40 40`.

**Example 2:** `2147483647 -2147483648 5 -2147483647` → `2 -2147483648 2147483648`.

**Why this example?** It has the 4 values around the edges of `int`. The winner is the 1 value whose absolute value does not fit in `int`, and it is followed by smaller readings that a broken program lets replace it.

**Example 3:** `-9 4 9 -9 0` → `1 -9 9`.

**Why this example?** 3 readings tie at 9, 2 of them are even the same value, -9. Only the position tells them apart, and the first one must win.

What did our hands do? We walked from left to right. For each reading we dropped the sign in our head and compared the size with the best so far. We moved the best only when the new size was strictly bigger.

Observations:

- We only need to remember the best so far: its position, its reading and its absolute value.
- "Strictly bigger" is the tie rule. An equal size must not move the best.
- In our heads, the absolute value of -2147483648 is simply 2147483648. In a 32-bit `int` it is not.

### Brute force

Let's first write something we are sure is correct, straight from the definition.

```
for each position i:
    i is the answer if
        no reading j is further from 0 than reading i, and
        no earlier reading j (j < i) is exactly as far from 0
    print the first such i
```

This checks the definition for every reading against every other one. In Python we can compare distances as exact squares, `x * x`, with no overflow at all. But it is O(n^2), about 6.4 · 10^9 comparisons for 8 · 10^4 readings, far too slow. We keep it as a checker for the small tests.

### Optimal

1 pass with a running best:

```
best_abs = -1, best = 0, best_i = 0
for i = 1 .. n:
    a = |reading i|            (computed so that 2147483648 is possible)
    if a > best_abs:           strictly bigger
        best_i = i, best = reading i, best_abs = a
print best_i, best, best_abs
```

Why is this correct? `best_abs` starts at -1, below every absolute value, so reading 1 always becomes the first best. After that, the best moves only to a strictly bigger absolute value. So after the loop, `best_abs` is the largest absolute value, and `best_i` is the first position that reached it: a later reading with the same absolute value fails `a > best_abs` and changes nothing. That is exactly the earliest strongest reading. Each step is O(1).

The whole difficulty is the line `a = |reading i|`. Here is where each language bites.

Could we just treat -2147483648 as a special case with an `if`? We could, and it would work. But special cases are easy to forget the next time, and the same trap appears in other shapes: `-x`, `x * -1`, `0 - x`. It is better to learn the 1 rule that removes all of them: do the arithmetic in a type that is wide enough before the result can overflow.

**The Java trap: `Math.abs` on an `int`.** Here is the tempting wrong turn. A Java programmer knows the absolute value can be 2147483648, so they make `a` a `long`:

```
long a = Math.abs(x);
```

It looks safe. **But this gives the wrong answer!** On sample 2 the program prints `1 2147483647 2147483647`. It never picks -2147483648.

Why? Java evaluates the right side first. `x` is an `int`, so Java calls the `int` version of `Math.abs`. That version returns `-x` for a negative `x`, computed in `int`. For -2147483648, `-x` overflows: the true answer 2147483648 is 1 past the top, and Java wraps around to the bottom, -2147483648. The Java documentation even states it: `Math.abs(Integer.MIN_VALUE)` is `Integer.MIN_VALUE`, a negative number. Only after that is the broken value widened into the `long`. So `a` is -2147483648, smaller than every other absolute value, and the strongest reading looks like the weakest. On our machine:

```
Math.abs(Integer.MIN_VALUE)       -> -2147483648
-Integer.MIN_VALUE                -> -2147483648
(long) Math.abs(Integer.MIN_VALUE) -> -2147483648
Math.abs((long) Integer.MIN_VALUE) -> 2147483648
```

The fix is the order: widen first, then take the absolute value. `Math.abs((long) x)` calls the `long` version, where 2147483648 fits easily. Another option is `Math.absExact(x)` (Java 15 and later). It does not give the right value either, but it fails loudly: on our machine it threw `ArithmeticException: Overflow to represent absolute value of Integer.MIN_VALUE`. A loud failure is much easier to find than a silent wrong value.

> **Note:** The same trap hides in plain negation. `-x` for an `int` `x` is also computed in `int`, so `long a = x < 0 ? -x : x;` has the same bug. Write `-(long) x`, so the minus is applied to a `long`.

**The C++ trap: `abs(INT_MIN)`.** In C++, `abs(x)` on an `int` returns an `int`. For `INT_MIN` the true answer does not fit, and signed overflow in C++ is undefined behaviour. With GCC on our machine, `abs(INT_MIN)` happened to give -2147483648, like Java. But undefined means the compiler may assume it never happens, and an optimised program can then behave in ways that no single value explains. Do not test what it does; avoid it. The safe form is `llabs((long long)x)`, or `std::abs((long long)x)`, which picks the `long long` overload.

What about `fabs(x)`? It converts the `int` to a `double` first, and a `double` holds 2147483648 exactly, so the value is right. But now the result is a `double`, and printing it with `cout` gives `2.14748e+09`, which is a wrong answer for a different reason. Converting it back to an integer type adds 1 more step to get wrong. Stay with integers: `llabs((long long)x)` is exact, short and prints as a plain number.

**The C++ trap: a 64-bit value stored back in `int`.** Some programmers widen correctly and still lose. In our second wrong version, `a` is computed with `llabs((long long)x)`, which is right, but the best so far is an `int`:

```
int best_abs = -1;
...
if (a > best_abs) { ...; best_abs = a; }
```

For -2147483648, `a` is 2147483648, and storing it in `int best_abs` gives -2147483648. In C++20 that conversion is defined as wrapping around modulo 2^32; GCC did the same before. So now the best has a negative absolute value, and the very next reading, with any `a` at least 0, replaces it. On sample 2 that program printed `4 -2147483647 2147483647`: the last reading took over. Every variable that can hold 2147483648 must be 64-bit, not only the first one.

> **Note:** Compile with `-Wall -Wextra -Wconversion`. GCC then warns when a `long long` is quietly stored into an `int`. It cannot warn about `abs(x)` on an `int`, because that is a legal call; that habit has to be yours.

**The tie trap.** The last wrong version has every type right but writes `a >= best_abs`. On a tie it moves to the later reading. On sample 1 it prints `4 40 40` instead of `2 -40 40`, and on sample 3 it picks position 4. The rule "earliest on a tie" is exactly "replace only on strictly bigger".

**Python and JavaScript.** Python integers have no fixed size, so `abs(-2147483648)` is 2147483648 with no trap at all. In JavaScript, numbers are doubles, which hold every integer up to 2^53 exactly, so `Math.abs(-2147483648)` is also 2147483648. The trap belongs to fixed-size integer types, which is why C++ and Java are where it bites.

**C.** `llabs((long long)x)` from `<stdlib.h>`, and print with `%lld`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the reading widened before the absolute value: `llabs((long long)x)` in C++, `Math.abs((long) x)` in Java?
- Is the best absolute value 64-bit too, not an `int`?
- Is the test strictly `a > best_abs`, so a tie keeps the earlier reading?
- Does `best_abs` start below every possible absolute value (-1 works, since every absolute value is at least 0)?
- Is the reading itself printed with its sign, and the position counted from 1?

[[code-tabs]]

The C++ code reads each reading as an `int`, computes `long long a = llabs((long long)x)`, and keeps `best_abs` as `long long`. The Java code computes `long a = Math.abs((long) x)` and keeps `long bestAbs`. The Python version uses plain `abs`, and the dry run below follows it.

## Testing / Reflection

Let's run the code on sample 1 and watch the best move.

[[visual:spike-dry-run]]

Reading 1 is 12, absolute value 12. The best was -1, so 12 becomes the best. Reading 2 is -40, absolute value 40, strictly bigger: the best moves to position 2. Reading 3 is 7, smaller. Reading 4 is 40, absolute value 40: equal, not bigger, so the best stays at -40. Reading 5 is -3 and reading 6 is 25, both smaller. We print `2 -40 40`.

Now picture sample 2 in the wrong Java version. Reading 1, 2147483647, becomes the best. Reading 2, -2147483648, gets `a = -2147483648` from `Math.abs`, which is not bigger, so it is skipped. Readings 3 and 4 are smaller than 2147483647. The program prints `1 2147483647 2147483647`, 1 short of the truth.

### How to catch it on your own machine

This bug lives in exactly 1 value, so random tests almost never find it: a random 32-bit value is -2147483648 with chance 1 in 4294967296. Test the edges on purpose. Keep a tiny file with `-2147483648`, `-2147483647`, `2147483647` and `0` in different orders, and run every solution that takes an absolute value on it. If the answer ever shows a negative absolute value, or skips -2147483648, look for `Math.abs` or `abs` on an `int`, or for an `int` that stores the result.

**Time complexity:** O(n). Each reading costs 1 absolute value and 1 comparison.

**Space complexity:** O(1). Only the best so far is kept; the readings are not stored.

Interesting observations:

- **The `int` range is not symmetric.** There is 1 more negative value than positive values, so negating the most negative one has nowhere to go.
- **Widening after the operation is too late.** `(long) Math.abs(x)` and `long a = Math.abs(x)` both widen a value that is already broken. The cast must come before the operation.
- **Every place the big value travels must be wide.** Computing `a` in 64 bits does not help if `best_abs` is an `int`.
- **Edge values need hand-made tests.** 1 bad value in 4294967296 never shows up by chance.
- **Languages fail with different noise.** Java wraps silently, `Math.absExact` throws, C++ gives undefined behaviour, and Python and JavaScript simply get it right. Know which one you are writing in, and what it does at the edge.

How we tested it:

- The brute force, which compares exact squares in Python, checked every small test.
- The samples hold the tie case and all 4 edge values of `int`.
- Many tests place -2147483648 at the start, in the middle, at the end, and 2 times in a row.
- Tests with -2147483648 first and smaller readings after it catch an `int` best that gets replaced.
- Tests where every reading is `v` or `-v` catch a tie that moves to the later reading.
- Random tests over the whole range check that ordinary values still work.

Common mistakes:

- `Math.abs(x)` or `abs(x)` on an `int`, even when the result goes into a `long`.
- `-x` on an `int` for a negative `x`.
- Keeping the best absolute value in an `int`.
- `>=` instead of `>`, which moves a tie to the later reading.
- Printing the absolute value with `%d` or into an `int`.

Related problems in this chapter: `product-limit-check` (overflow in a product, where the fix is also to widen before the operation) and `safe-midpoint-search` (overflow in `l + r`, avoided by changing the formula instead of the type).

Interview follow-ups:

- **What if you must stay in 32-bit integers?** Compare "negative absolute values" instead. For any `int` `x`, the value `x < 0 ? x : -x` is `-|x|`, and it always fits in `int`, because every positive value has a negative partner. The largest `|x|` is the smallest `-|x|`. Only at print time, convert to 64 bits to show `|x|`.
- **What if the task asks for the reading closest to 0?** Flip the test to `a < best_abs` and start `best_abs` above every possible value, for example 2147483649 in a 64-bit variable. The same widening rule applies.
- **What if the readings are 64-bit (`long long`, `long`)?** Then the same trap moves up: `llabs(LLONG_MIN)` is undefined and `Math.abs(Long.MIN_VALUE)` is negative. There is no wider standard type, so use the "negative absolute value" trick, `__int128` in GCC, or `Math.absExact` to fail loudly.

- **What if you must print the difference between the strongest and the weakest reading?** The difference of 2 `int` values can reach 4294967295, so it overflows too. Widen both readings before you subtract: `(long long)hi - lo` in C++, `(long) hi - lo` in Java.

**Revision card:** the absolute value of -2147483648 is 2147483648, 1 past `INT_MAX`. Java `Math.abs(Integer.MIN_VALUE)` returns -2147483648, and C++ `abs(INT_MIN)` is undefined. Widen first: `llabs((long long)x)`, `Math.abs((long) x)`, and keep every variable that holds it 64-bit. For "earliest on a tie", replace only when strictly bigger.

**Cast first, then take the absolute value: the most negative int has no positive twin.**
