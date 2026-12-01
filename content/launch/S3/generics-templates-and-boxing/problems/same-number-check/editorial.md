## Problem

**Meera writes every payment in a notebook, and her UPI app keeps its own list. For each of `n` lines you get the notebook amount `a` and the app amount `b`. Print `YES` if they are equal, else `NO`.**

```
Input:
5
100 100
128 128
-129 -129
1000000000 999999999
-7 7

Output:
YES
YES
YES
NO
NO
```

The first three lines match. The fourth differs by 1. The fifth has the same digits but different signs.

## Understand The Problem

The task looks too easy: compare two numbers. That is exactly why it is in this chapter. The comparison is easy; choosing the right **type** for the numbers is where people slip.

> **Note:** In Java, `int` and `Integer` look alike but behave differently under `==`. This problem is built to catch that.

Break the statement into parts:

- **Each line is a separate question.** We print one answer per line.
- **Equal means the same number.** −7 and 7 are not equal.
- **Amounts can be negative** (a refund).

### Questions about the input

- How many lines? **1 to 4 · 10^4.**
- How large can an amount be? **Up to 10^9 in absolute value.**
- Does it fit in a 32-bit `int`? **Yes.** An `int` holds up to 2147483647.

### Questions about the output

- `YES` or `NO`, in capitals, one per line.

## Coming Up With The Solution

Let's try a few lines by hand.

**Example 1:** `100 100` → YES.

**Why this example?** It is a small, plain match. Almost every program gets it right, so it hides bugs.

**Example 2:** `128 128` → YES.

**Why this example?** 128 is just outside the range −128..127. In Java, that range is where `==` on `Integer` objects happens to work. At 128 it stops working.

**Example 3:** `16777217 16777216` → NO.

**Why this example?** 16777216 is 2^24. A `float` keeps only 24 bits of a number, so it cannot tell these two apart.

**Example 4:** `-7 7` → NO.

**Why this example?** It catches anyone who compares the absolute values.

Observations:

- The rule is one line: `a == b`.
- Every value fits in a 32-bit `int`, so `int` is the right type in C++ and Java.
- The danger is not the rule. The danger is a type that does not hold the number exactly, or an `==` that compares something other than the number.

### Brute force

Read both numbers into `int` and compare them with `==`. That is already the full solution. There is no slower way worth writing. The interesting part is the wrong turns, so let's look at them closely.

**Wrong turn 1: Java `Integer` in a list.** Suppose you first store all values in `ArrayList<Integer>` and compare later:

```
if (notebook.get(i) == app.get(i)) ...
```

`get` returns an `Integer` object, not an `int`. For two objects, `==` asks "are these the same object?". It does not look at the numbers. **But this gives the wrong answer!** `128 128` prints `NO`.

Why does `100 100` still print `YES`? When Java boxes an `int` into an `Integer` (autoboxing), it calls `Integer.valueOf`. For values from −128 to 127, `valueOf` returns one shared object from a cache. So both 100s are the same object, and `==` is true by luck. For 128 Java makes two new objects, and `==` is false.

Trace it on the first sample. Line 1: both 100s are the cached object, so `YES`. Line 2: two new objects for 128, so `NO`. Line 3: two new objects for −129, so `NO`. Lines 4 and 5 are `NO` anyway. The program prints `YES NO NO NO NO` instead of `YES YES YES NO NO`. Only 1 of the 3 equal lines survives.

> **Note:** The fix is `a.equals(b)`, or unboxing first: `int x = notebook.get(i);`. When one side of `==` is an `int`, Java unboxes the other side and compares numbers.

**Wrong turn 2: Python `is`.** `a is b` also asks "same object?". CPython keeps one shared object for each int from −5 to 256, so small values pass and −129 prints `NO`. Always use `==` for numbers in Python.

**Wrong turn 3: C++ `float`.** `float a, b; cin >> a >> b;` looks harmless. A `float` stores 24 bits of precision. Every integer up to 2^24 = 16777216 is exact, but above that some neighbours share one `float`. So `16777217 16777216` prints `YES`, and so does `1000000000 999999999`. A `double` keeps 53 bits and would be exact here, but `int` is the honest type for whole numbers.

### Optimal

Same as the brute force: one comparison per line, with the right types.

In C++ we write a tiny template:

```
template <typename T>
bool same(const T& a, const T& b) { return a == b; }
```

and call it with `int`. The template itself is never the problem; the type we give it is. `same<int>` is correct. `same<float>` compiles just as happily and is wrong.

In Java we **choose primitives on purpose**: `int a, b` and `a == b`. No boxing, no cache, no surprise.

Boxing has two more costs worth knowing:

- **Memory.** An `int` is 4 bytes. An `Integer` is an object of about 16 bytes, plus a 4 to 8 byte reference to it. A list of 10^6 `Integer` values can take 20 MB where an `int[]` takes 4 MB.
- **Null.** An `Integer` can be `null`. Unboxing `null` (for example `int x = map.get(key);` for a missing key) throws a `NullPointerException`.

## Writing The Solution

Sanity checks first:

- Are the values read into `int` (not `float`, not `short`)?
- In Java, are both sides of `==` primitives? If you keep `Integer`, do you use `equals`?
- Is the output `YES` / `NO` in capitals, one per line, built in one string?

[[code-tabs]]

> **Note:** The Java reference reads with `StreamTokenizer`. It returns numbers as `double`, which is exact for every value up to 2^53, so the cast to `int` loses nothing here.

## Testing / Reflection

Let's run the code on the first sample.

[[visual:same-dry-run]]

**Time complexity:** O(n), one comparison per line.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **The same `==` means two things in Java.** On primitives it compares values. On objects it compares references.
- **Caches make bugs look random.** 127 works, 128 fails. Tests with only small numbers never show it.
- **A float is not "a number with a dot".** It is a number with 24 bits of precision. Use integers for whole numbers.

Common mistakes:

- `Integer == Integer` in Java.
- `is` in Python.
- Reading whole numbers into `float`.

Related problems in this chapter: `bigger-of-two-any` (one template for two types) and `generic-pair-ranking` (where the same `Integer ==` trap breaks a sort).

Interview follow-ups:

- What if values went up to 10^18? Use `long long` / `long`. In Java the `Long` cache is also −128..127, so the same trap exists.
- What prints `Integer a = 127, b = 127; a == b`? `true`. With 128? `false`. With `a.equals(b)`? `true` both times.

**Revision card:** compare numbers as numbers: `int` and `==`, or `equals` on `Integer`; never `is`, never `float` for whole numbers.

**`==` on objects asks "same box?", not "same number?".**
