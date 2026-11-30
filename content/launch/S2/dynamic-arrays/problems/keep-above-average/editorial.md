## Problem

**We get `n` daily results, some negative. Return a new list with the values strictly above the average, in their order. Compare exactly, as `x · n > total`. Print the size of the list and the list.**

```text
Input              Output
5                  2
12 -4 7 30 -10     12 30
```

The total is `35`, so the average is `35 / 5 = 7`. Only `12` and `30` are above `7`. The value `7` itself is equal to the average and does not count.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is the average a whole number?" Often it is not, and the way you handle the fraction decides whether your answer is right.

Let's break the statement into its **key parts**:

- We need the **total** of all `n` values before we can judge any one of them.
- We keep values **strictly above** the average. **Equal does not count.**
- The test is **`x · n > total`**, in 64-bit integers.
- The function returns a **new list**, in input order.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> aboveAverage(const vector<long long>& v) {
    // 1. add up the total
    // 2. keep each x with x * n > total
}
```

We don't know the body yet, but we already see two passes: one to add up, one to choose.

### Questions about the values

- Can a value be negative? **Yes**: a loss.
- Can the total be negative? **Yes.**
- How big can the total get? Up to `10^5 · 10^9 = 10^14`. That **does not fit** in a 32-bit `int`, so the total is a `long long` / `long`.
- And `x · n`? Also up to `10^14`, also 64 bits.

> **Note:** Why `x · n > total` and not `x > total / n`? Because `n` is positive, multiplying both sides by `n` keeps the direction of `>`. Now both sides are whole numbers, and nothing is ever rounded.

### Questions about the output

- Can nobody be above the average? **Yes**: when all values are equal. Then print `0` and an empty line.
- Can everybody be above it? **No.** Some value is always at or below the average.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 -4 7 30 -10   ->  2 / 12 30
```

**Why this example?** The average `7` is a whole number and one value is exactly equal to it, so it tests the "equal does not count" rule.

```text
-1 0 0   ->  2 / 0 0
```

**Why this example?** The average is `-1/3`, a fraction below 0. Both `0` values are above it. This is where integer division goes wrong.

```text
6 6 6 6   ->  0 / (empty line)
```

**Why this example?** Every value equals the average, so the answer is the empty list.

We will use the first example for our hand run.

Some observations:

- The answer depends on **all** values, so one pass to get the total must come first.
- After that, each value is judged **alone**, in `O(1)`.
- How many values pass is not known until the end, so a growing list fits.

### Brute force

The direct idea: compute the average as a real number and compare.

```python
avg = sum(v) / n
above = [x for x in v if x > avg]
```

In Python with an exact fraction this is correct. But with a `double`, very large totals can lose their last digits. And in C++ or Java the "obvious" version, `long long avg = total / n;`, is **integer** division, which throws the fraction away.

### Optimal

Let's avoid division completely. First pass, the total:

```cpp
long long n = v.size();
long long total = 0;
for (long long x : v) total += x;
```

Second pass, the choice:

```cpp
vector<long long> above;
for (long long x : v)
    if (x * n > total) above.push_back(x);
```

Let's run it by hand on `12 -4 7 30 -10`. `n = 5` and `total = 35`. Starting from box 0:

- `12 × 5 = 60 > 35`: keep. `above = [12]`.
- `-4 × 5 = -20`, not more than `35`: skip.
- `7 × 5 = 35`, **not more** than `35`: skip. This is the equal case.
- `30 × 5 = 150 > 35`: keep. `above = [12, 30]`.
- `-10 × 5 = -50`: skip.

> **Note:** In C++ and Java, integer division rounds **toward 0**. So `-1 / 3` is `0`, not `-1`. For a negative total, the rounded average is **bigger** than the real one, and values just above the real average are lost.

A wrong turn worth seeing: a common first try is `avg = total / n; keep x > avg`. On `-1 0 0`, `avg = -1 / 3 = 0`, and `0 > 0` is false, so it prints `0`. The right answer is `2`. **Lesson: when you compare with a fraction, multiply instead of dividing.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the total a `long long` / `long`? Yes, it can reach `10^14`.
- Is `n` a `long long` in `x * n`? Yes, so the product is 64-bit.
- Is the test strict, `>`? Yes, so equal values are left out.
- Is the empty answer safe? Yes: line 2 is empty.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the second pass on the first sample, step by step: each value, its product, and the choice.

[[visual:above-average-dry-run]]

### What is the time complexity?

Two passes over `n` values with `O(1)` work each, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra for the new list in the worst case.

### Interesting observations

- Some answers need the whole input first. Here the total comes before any choice, so we **must** walk the list twice.
- Turning `x > total / n` into `x · n > total` removes rounding for good. The same trick works for any comparison with a fraction.
- Strict `>` gives the "equal does not count" rule with no extra code.

### Common mistakes

- `avg = total / n` with integer division, which is wrong for negative totals.
- `>=` instead of `>`.
- An `int` total, which overflows when values reach 10^9.
- `int n` in C++ with `x * n`: here `x` is `long long`, so it is still safe, but `int * int` would overflow.

### Edge cases our tests check

All values equal, one value, negative totals with fractional averages, a value equal to the average, values near `10^9` whose total passes `2^31 - 1`, and long inputs of up to 10^5 values.

### Interview follow-ups

- "Can you do it in one pass?" Not without the total. You could store the values and decide later, but that is the same two passes.
- "What about values above the median?" That needs sorting, which comes in S3.

**Reflection links a new idea to an old one: multiplying out a fraction is the same move as cross-multiplying in school maths, now used to keep a program exact.**
