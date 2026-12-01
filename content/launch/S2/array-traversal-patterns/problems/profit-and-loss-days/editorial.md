## Problem

**We get the result of `n` days in rupees: positive for a profit, negative for a loss, `0` for neither. We must print the total profit, the total loss as a positive amount, and the net, using two sum functions `totalProfit(a)` and `totalLoss(a)` in 64-bit.**

```text
Input                               Output
7                                   5000 3000 2000
1200 -450 0 3000 -2500 800 -50
```

The profit days add up to `1200 + 3000 + 800 = 5000`. The loss days add up to `450 + 2500 + 50 = 3000`. The net is `5000 - 3000 = 2000`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any sum, ask how big the total can get: that answer picks the data type.

Let's break the statement into its **key parts**:

- We get `n` **daily results**, one number per day.
- The **total profit** adds only the days **above 0**.
- The **total loss** adds only the days **below 0**, and it is written as a **positive** amount.
- The **net** is profit minus loss. It **can be negative**.
- A day of `0` adds to neither total.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long totalProfit(const vector<long long>& a) {
    long long profit = 0;
    // add the days above 0
    return profit;
}

long long totalLoss(const vector<long long>& a) {
    long long loss = 0;
    // add the days below 0, as positive amounts
    return loss;
}
```

We don't know the tests yet. But we know what goes in (the days), what comes out (one total each), and that both totals start at 0.

### Questions about the days

- Can a day be negative? **Yes**, that is a loss day.
- Can a day be 0? **Yes**. It adds nothing.
- How big is one day? **Up to 10^9 rupees, either way.** That fits in `int`.
- How many days? **Up to 10^5.**

### Questions about the totals

- How big can a total get? **10^5 × 10^9 = 10^14.** A 32-bit `int` stops at `2147483647`, about `2·10^9`. So the totals **must be 64-bit**: `long long` in C++, `long` in Java.
- Is the loss printed as a negative number? **No**, as a positive amount. A day of `-450` adds `450` to the loss.
- Can the net be negative? **Yes**, when the losses are bigger.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1200 -450 0 3000 -2500 800 -50   ->  5000 3000 2000
```

**Why this example?** It has profit days, loss days and a zero day. Small numbers let us add by hand.

```text
1000000000 1000000000 1000000000 -1000000000   ->  3000000000 1000000000 2000000000
```

**Why this example?** Three days of `10^9` already make `3·10^9`, past the `int` limit. With `int` totals this prints a negative profit.

```text
-7 -8 -9   ->  0 24 -24
```

**Why this example?** No profit at all. The profit stays `0`, the loss is `24` (positive), and only the net is negative.

We will use the first sample for our hand run.

Some observations:

- This is the lesson's **sum**, with a test in front of each add, like counting with an `if`.
- For a loss day, `a[i]` is negative, so `-a[i]` is the positive amount we add.
- `net = profit - loss` is the same as the plain sum of all days, because a zero day adds nothing to either.

### Brute force

The most direct idea: make one list of the profit days and one list of the losses as positive amounts, then add each list.

```python
gains = [x for x in a if x > 0]
falls = [-x for x in a if x < 0]
print(sum(gains), sum(falls), sum(gains) - sum(falls))
```

This is correct, and Python numbers never overflow. But it copies up to `10^5` days only to add them, and in C++ or Java it still needs 64-bit totals.

### Optimal

Two sums with a test, each in its own function, both in 64-bit. `totalProfit` adds `a[i]` when `a[i] > 0`. `totalLoss` adds `-a[i]` when `a[i] < 0`.

```python
def total_loss(a):
    loss = 0
    for i in range(len(a)):
        if a[i] < 0:
            loss += -a[i]
    return loss
```

`total_profit` is the same walk with `a[i] > 0` and `profit += a[i]`. Let's run both by hand on `1200 -450 0 3000 -2500 800 -50`, starting from index 0.

`totalProfit`:

- `i = 0`: `1200 > 0`. `profit = 1200`.
- `i = 3`: `3000 > 0`. `profit = 4200`.
- `i = 5`: `800 > 0`. `profit = 5000`. The other days are not above 0.

`totalLoss`:

- `i = 1`: `-450 < 0`. Add `450`. `loss = 450`.
- `i = 4`: `-2500 < 0`. Add `2500`. `loss = 2950`.
- `i = 6`: `-50 < 0`. Add `50`. `loss = 3000`.

Box `2` holds `0`, and both tests skip it. The harness prints `5000 3000 2000`.

A wrong turn worth seeing: many people write `loss += a[i]` for the loss days. Then the loss comes out as `-3000`, and the net `5000 - (-3000)` becomes `8000`: the losses are added instead of taken away. **Lesson: when the problem says "as a positive amount", flip the sign of each negative day before you add it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are both totals `long long` / `long`, starting at 0? Yes.
- Does profit use `> 0` and loss use `< 0`? Yes.
- Does the loss add `-a[i]`, a positive amount? Yes.
- Is the net `profit - loss`? Yes, `2000` on the sample.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each profit day and each loss day, and how the two totals grow.

[[visual:profit-loss-dry-run]]

### What is the time complexity?

Each function walks the days once, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: two totals and a loop index.

### Interesting observations

- The net equals the plain sum of all days. We could check our two functions with one extra sum.
- The type of the **total** matters, not the type of each day. Each day fits in `int`; the sum does not.
- In C++, signed `int` overflow is undefined behaviour: the program may print anything. Java wraps around to a wrong number. Both are wrong answers.

### Common mistakes

- Keeping the totals in `int`, which overflows on big tests.
- Adding negative days with their sign, which makes the loss negative and the net too big.
- Using `>= 0` for profit: harmless here, because a zero day adds 0, but it hides what the test means.

### Edge cases our tests check

A single zero day, a single loss day, only zero days, only loss days, only profit days, a net of exactly 0, `70000` days of `10^9` (a total of `7·10^13`), and `70000` days of `-10^9`.

### Interview follow-ups

- "Also print how many days made a profit." Add a counter next to the sum in the same `if`.
- "Find the best stretch of days in a row." That is a different and harder problem (maximum subarray sum), solved later with Kadane's idea.

**Reflection: a sum with a test is two lessons in one walk, so check the test and check the type of the total, both, before you run it.**
