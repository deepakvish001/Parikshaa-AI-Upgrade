## Problem

**An array holds the profit of each of `n` days. For each day, print the running total: the sum from day 1 up to that day. Write a function `runningTotals(a)` that returns the array `r` with `r[i] = a[0] + ... + a[i]`, and keep it fast for 10^5 days.**

```text
Input                       Output
6                           120 80 380 380 630 550
120 -40 300 0 250 -80
```

After day 1 the total is `120`. Day 2 lost `40`, so the total is `80`. Then `80 + 300 = 380`, `380 + 0 = 380`, `380 + 250 = 630` and `630 - 80 = 550`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Two answers decide this problem: how big `n` is, and how big a total can get.

Let's break the statement into its **key parts**:

- We get `n` profits and store them in an array `a`. Day `d` is at index `d - 1`.
- For every index `i` we need **one number**: `a[0] + a[1] + ... + a[i]`. It **includes** day `i` itself.
- The answer is a **new array** `r` of size `n`, printed on one line.
- `n` can be **10^5**, so the program must be fast.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> runningTotals(const vector<int>& a) {
    int n = a.size();
    vector<long long> r(n);
    // r[i] = a[0] + a[1] + ... + a[i]
    return r;
}
```

We don't know the loop yet. But we already see one choice: `r` holds `long long`, not `int`. Let's see why.

### Questions about the profits

- Can a profit be negative? **Yes**. A rainy day can be a loss.
- Can a profit be zero? **Yes**.
- How big can one profit be? **Between -10^9 and 10^9**. One day fits in an `int`.

### Questions about the totals

- How big can a total be? **Up to `10^5 · 10^9 = 10^14`** in size, positive or negative.
- Does that fit in an `int`? **No**. An `int` stops at `2^31 - 1 = 2147483647`, about `2.1 · 10^9`. Three days of `10^9` already pass it.
- Can a total be negative or zero? **Yes**, and we print it as it is.

> **Note:** "How big can the answer get?" is a different question from "how big is the input?". Here every input fits in 32 bits, but the answers need 64 bits.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 7 1      ->  5 12 13
```

**Why this example?** It is the simplest case: small positive numbers, so every total is easy to check in your head.

```text
10 -10 10  ->  10 0 10
```

**Why this example?** A negative profit pulls the total down, and a total can be exactly `0`. Nothing special happens; we keep adding.

```text
1000000000 1000000000 1000000000  ->  1000000000 2000000000 3000000000
```

**Why this example?** It is the overflow example. The third total, `3000000000`, does not fit in an `int`. With an `int` total it would wrap to a negative number.

We will use the first sample for our hand run: it has positive days, a loss and a zero day.

Some observations:

- `r[0]` is just `a[0]`.
- `r[1] = a[0] + a[1] = r[0] + a[1]`. And `r[2] = a[0] + a[1] + a[2] = r[1] + a[2]`.
- In general, **`r[i] = r[i - 1] + a[i]`**. The total of today is the total of yesterday plus today's profit.

### Brute force

The most direct idea: for every day, add up all the days from the start.

```python
for i in range(n):
    s = 0
    for j in range(i + 1):
        s += a[j]
    r[i] = s
```

This is correct. But how much work is it? Day `0` needs `1` addition, day `1` needs `2`, and the last day needs `n`. That is `1 + 2 + ... + n`, about `n · n / 2`. For `n = 10^5` it is about `5 · 10^9` additions, which takes far longer than the time limit. And almost all of it is repeated: to find `r[5]` we add `a[0]` to `a[4]` again, though we already added them for `r[4]`.

### Optimal

Let's use the observation `r[i] = r[i - 1] + a[i]`. We keep **one running total**. Each day we add that day's profit to it, and we copy the total into `r[i]`:

```python
def running_totals(a):
    n = len(a)
    r = [0] * n
    total = 0
    for i in range(n):
        total += a[i]
        r[i] = total
    return r
```

Let's run it by hand on the first sample, starting from index 0, with `total = 0`:

- `i = 0`: `total = 0 + 120 = 120`, so `r[0] = 120`.
- `i = 1`: `total = 120 + (-40) = 80`, so `r[1] = 80`.
- `i = 2`: `total = 80 + 300 = 380`, so `r[2] = 380`.
- `i = 3`: `total = 380 + 0 = 380`, so `r[3] = 380`.
- `i = 4`: `total = 380 + 250 = 630`, so `r[4] = 630`.
- `i = 5`: `total = 630 + (-80) = 550`, so `r[5] = 550`.

So `r` is `120 80 380 380 630 550`, the same as expected, with one addition per day.

> **Note:** The trick here is **reuse**. The brute force forgets everything after each day. The optimal remembers one number, the total so far, and that one number saves almost all the work. Whenever you see the same sum computed again and again, ask what you could remember.

A wrong turn worth seeing: in Java or C++, a learner writes `int total = 0`. Every single profit fits in an `int`, and the small tests pass. Then three days of `10^9` arrive. The true total `3000000000` is bigger than `2147483647`, and an `int` wraps around to `-1294967296`. **Lesson: choose the data type for the biggest answer, not for the biggest input.**

Another small trap is the order of the two lines in the loop. If we write `r[i] = total` **before** `total += a[i]`, every answer is one day behind and day 1 prints `0`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `total` 64-bit? Yes: `long long` in C++, `long` in Java.
- Is `r` 64-bit too? Yes, `vector<long long>` and `long[]`.
- Do we add **first**, then store? Yes: `total += a[i]`, then `r[i] = total`.
- Does `total` start at `0`, before the loop? Yes, and it is never reset inside the loop.

[[code-tabs]]

Notice how short this part is. The real work was in seeing that each total reuses the one before it.

## Testing / Reflection

Let's watch the code on the first sample, day by day: the running total changes, and each value drops into the next box of `r`.

[[visual:running-totals-dry-run]]

### What is the time complexity?

One addition and one store per day, so the time complexity is `O(n)`. The brute force was `O(n²)`. For `n = 10^5` that is the difference between about `10^5` steps and about `5 · 10^9` steps.

### What is the space complexity?

`O(n)` for the answer array `r`, and `O(1)` extra for `total`.

### Interesting observations

- This array `r` has a name: **prefix sums**. Later it lets you find the sum of any block from `a[lo]` to `a[hi]` in `O(1)`, as `r[hi] - r[lo - 1]`.
- Each step depends on the step before it, so the loop must go from left to right.
- The last value, `r[n - 1]`, is the sum of the whole array.

### Common mistakes

- Recomputing each total from scratch: correct but `O(n²)`, and it times out.
- Keeping `total` in a 32-bit `int`, which overflows.
- Storing `total` before adding today's profit, which shifts every answer by one day.
- Resetting `total = 0` inside the loop.

### Edge cases our tests check

`n = 1`, all zeros, all losses, a total that comes back to `0`, a total of exactly `2^31` and one below `-2^31`, the largest and smallest profits, `10^5` small values (where the slow idea times out), and `50,000` days of nearly `10^9` (where an `int` total overflows).

### Interview follow-ups

- "Now answer many questions: what is the sum from day `l` to day `r`?" Build the prefix sums once, then each question is one subtraction.
- "Can you do it without a new array?" Yes: overwrite `a[i]` with `a[i - 1] + a[i]`, from left to right, if `a` is 64-bit.

**Reflection links a new idea to an old one: a running total is the same `sum += x` loop you already know, with one change: you write down the sum after every step instead of only at the end.**
