## Problem

**A mess bill of `T` rupees is shared by `n` friends. Everyone pays `T / n`, and the first `T % n` friends by roll number pay 1 rupee more. Print how many friends pay each amount, in one line if the bill splits exactly and in two lines otherwise.**

```text
Input          Output
1000 6         4 friends pay 167
               2 friends pay 166
```

`1000 / 6` is `166` with `4` rupees left over. Those 4 rupees go one each to the first 4 friends, so 4 friends pay 167 and the other 2 pay 166.

## Understand The Problem

Let's not jump to code. A story with money in it usually hides two things: a rule about rounding, and a number that is bigger than it looks.

> **Note:** In an interview, ask about the size of every number before you choose a type. "How big can the bill be?" takes five seconds, and here the answer (`10^12`) decides between a program that works and one that crashes.

Let's break the statement into its **key parts**:

- **Input:** one line with two numbers, the bill `T` and the number of friends `n`.
- **Output:** one or two lines, each of the form `count friends pay amount`.
- **Rule 1:** everyone pays the **base share** `T / n`, rounded down.
- **Rule 2:** the **leftover** `T % n` rupees go one each to the first friends, so `r = T % n` friends pay `T / n + 1`.
- **Rule 3 (the output rule):** when `r = 0`, print **only one line**. It is important: a line like `0 friends pay 167` is wrong output.

The hostel, the mess and the roll numbers are decoration. Roll order only tells us **who** pays more; we only print **how many**.

Before any logic, let's write the shape of the code:

```cpp
vector<string> splitBill(long long T, long long n) {
    // return one or two lines, for example "4 friends pay 167"
}
```

We don't know the body yet, but we know what goes in (two numbers) and what comes out (a short array of lines).

### Questions about the numbers

- How big can `T` be? **Up to 10^12.** That is more than `2147483647`, so `int` is not enough. We need `long long` in C++ and `long` in Java.
- How big can `n` be? **Up to 10^6.** It fits in `int`, but it is used with `T`, so we keep it 64-bit too.
- Can `T` be smaller than `n`? **No**, the constraints say `n ≤ T`, so every friend pays at least 1.
- Can `n` be 1? **Yes**. Then `r = 0` and one friend pays everything.

> **Note:** This is the lesson's constraint check in action: multiply or compare the largest values with the limits of `int`. `10^12` is about 500 times the `int` limit.

### Questions about the output

- How many lines? **Two** when `r > 0`, **one** when `r = 0`.
- Which line first? The friends who pay **more** (`r` of them), then the rest.

## Coming Up With The Solution

Let's solve small examples by hand first.

```text
10 4    ->  2 friends pay 3
            2 friends pay 2
```

**Why this example?** It is small enough to check with fingers: 4 friends pay 2 each (8 rupees), 2 rupees are left, and the first 2 friends take one each.

```text
13 7    ->  6 friends pay 2
            1 friends pay 1
```

**Why this example?** The leftover is as big as it can be, `n - 1 = 6`. Only one friend pays the lower share, and the line still says `friends`.

```text
7 7     ->  7 friends pay 1
```

**Why this example?** The bill splits exactly, so `r = 0`. This is the case where the output has only one line.

Let's put the hand results in a table:

| T | n | T / n | T % n | lines |
|---|---|---|---|---|
| 10 | 4 | 2 | 2 | 2 |
| 13 | 7 | 1 | 6 | 2 |
| 7 | 7 | 1 | 0 | 1 |

Some observations:

- The base share is exactly `T / n` and the leftover is exactly `T % n`. The lesson's bus rows example used the same pair: full rows and the last row.
- The leftover is always less than `n`, so no friend ever pays 2 rupees more.
- The answer checks itself: `r · (base + 1) + (n - r) · base` must equal `T`.

### Brute force

The most direct idea: make an array `share` of `n` boxes, put `T / n` in every box, then add 1 to the first `T % n` boxes. Now count how many boxes hold the higher amount and how many hold the lower one.

```python
share = [T // n] * n
for i in range(T % n):
    share[i] += 1
```

This is correct and it shows the story clearly: one box per friend. It needs `n` boxes and `n` steps, which is fine for `n ≤ 10^6`, but it does work the answer does not need. The counts are already known: `r` boxes got the extra rupee.

### Optimal

Read the counts straight from the division:

```python
base = T // n
r = T % n
if r > 0:
    lines = [f"{r} friends pay {base + 1}", f"{n - r} friends pay {base}"]
else:
    lines = [f"{n} friends pay {base}"]
```

Let's run it by hand on `1000 6`, from the first line:

- `base = 1000 // 6 = 166`.
- `r = 1000 % 6 = 4`.
- `r > 0`, so the first line is `4 friends pay 167` and the second is `2 friends pay 166`.
- Check: `4 · 167 + 2 · 166 = 668 + 332 = 1000`. It adds back to the bill.

A wrong turn worth seeing: a first try often prints both lines every time. On `7 7` it prints `0 friends pay 2` and then `7 friends pay 1`. The maths is right, but the output is wrong. **Lesson: the output format is a rule too. Write down the special case (`r = 0`) when you pull the rules out of the story.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `T` read into a 64-bit type (`long long`, `long`)? Yes.
- Does the `r = 0` case print exactly one line? Yes.
- Is the higher share `base + 1` and its count `r`, not `n - r`? Yes.
- Do the two counts add up to `n`? `r + (n - r) = n`.

[[code-tabs]]

Notice how short this part is. The real work was in reading the rules and the constraints.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the base share, the leftover, each line, and the check.

[[visual:mess-bill-dry-run]]

### What is the time complexity?

One division, one remainder and at most two lines: the time complexity is `O(1)`.

### What is the space complexity?

`O(1)`: two short lines of text. The brute force needed `O(n)` for its array.

### Interesting observations

- Division and remainder always come as a pair: `T = n · (T / n) + T % n`. Every "share equally, leftover to the first few" story uses this.
- The check step of Pólya's method is one line of maths here, and it catches a swapped count at once.
- The type is decided by the constraints, not by the sample. A small sample works with `int`; the hidden tests do not.

### Common mistakes

- Reading `T` with `int` or `Integer.parseInt`, which fails for bills above `2147483647`.
- Printing a `0 friends pay ...` line when the bill splits exactly.
- Giving the higher share to `n - r` friends instead of `r`.
- Printing the lower-share line first.

### Edge cases our tests check

One friend; every friend paying 1; leftover 1 and leftover `n - 1`; bills just above the `int` limit; the largest bill with the most friends; two groups of the same size.

### Interview follow-ups

- "Now print the share of each friend in roll order." Fill an array, like the brute force: the first `r` boxes get `base + 1`.
- "What if the leftover goes to the last friends instead?" Only the order of the two lines changes.

**Reflection links a new idea to an old one: sharing a bill is the bus rows table again, with `T / n` full shares and `T % n` leftover rupees.**
