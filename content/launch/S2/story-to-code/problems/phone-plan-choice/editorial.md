## Problem

**Kavya can pay `d` for each day on which she uses data, or `m` for the whole month of 30 days. Given her 30 days as `0`/`1` values, we must return the cost of the cheaper plan and its name (`DAILY`, `MONTHLY` or `SAME`) from a function `choosePlan(d, m, used)`.**

```text
Input                                                            Output
15 299                                                           105 DAILY
1 0 0 1 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0 0 0 0 0 0 1 0 0 0 0
```

She uses data on 7 days, so the daily plan costs `15 × 7 = 105`. That is less than `299`.

## Understand The Problem

Let's not jump to code. A long story hides a short problem, and if we first pull out the input, the output and the rules, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the story into its **key parts**:

- **Input:** two prices `d` and `m`, then **30 values**, one per day, each `0` or `1`.
- **Output:** one cost and one name. The name is one of **three** words, not two.
- **Rule 1:** the daily plan charges `d` **only on days with a `1`**. Days with `0` are free.
- **Rule 2:** the monthly plan always costs `m`, even if she never uses data.
- **Rule 3:** equal bills print `SAME`. This is important, because it is easy to forget.

Everything else (the hostel, Pune, the Wi-Fi at home) is decoration. Before any logic, let's write the shape of the code:

```cpp
Choice choosePlan(long long d, long long m, const vector<int>& used) {
    // count the days with data
    // daily bill = d * that count
    // compare with m: DAILY, MONTHLY or SAME
}
```

We don't know every line yet, but we know what goes in, what comes out, and the three steps in between.

### Questions about the days

- How many values? **Exactly 30**.
- Can all of them be `0`? **Yes**. Then the daily plan costs `0`.
- Can all of them be `1`? **Yes**. Then the daily plan costs `30 × d`.

### Questions about the prices

- Can a price be `0`? **No**. Both are at least `1`.
- How big? **Up to 10^9 each.**
- Does the daily bill fit in an `int`? **No**. `30 × 10^9 = 3 × 10^10`, far above `2.1 × 10^9`.

> **Note:** The constraints chose our type for us. We multiplied the largest values, `d` and 30, and the product passed the `int` limit. So `d`, `m` and the bill are 64-bit: `long long` in C++, `long` in Java.

### Questions about the output

- One line: the cost, a space, the name in capitals. The harness prints it; our function returns the pair.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small examples by hand first.

```text
d = 15, m = 299, 7 data days   ->  15 * 7 = 105 < 299   ->  105 DAILY
```

**Why this example?** It is the normal case: some days with data, some without, and a clear winner.

```text
d = 12, m = 300, 25 data days  ->  12 * 25 = 300 = 300  ->  300 SAME
```

**Why this example?** The two bills are equal. It checks Rule 3, the case most people forget.

```text
d = 9, m = 50, 0 data days     ->  9 * 0 = 0 < 50       ->  0 DAILY
```

**Why this example?** No data at all. The daily plan costs nothing, and the answer cost is `0`.

We will use the first example for our hand run: it has days of both kinds and only 7 ones to count.

Some observations:

- The daily bill depends on **how many** days have data, not on which ones.
- The monthly bill does not depend on the days at all.
- So the whole problem is: **count the ones, multiply once, compare once.**

### Brute force

The most direct idea follows the story word by word: walk through the 30 days and add `d` to a running bill on each day with data.

```python
daily = 0
for x in days:
    if x == "1":
        daily += d
```

This is correct, and with only 30 days it is fast. But it hides the count: when we check the answer by hand we think "7 days", not "15 + 15 + 15...". Let's make the count a variable of its own.

### Optimal

Count the days with data, then multiply once. Starting from index 0 on the first example:

- `used[0] = 1`: `days = 1`.
- `used[1] = 0`, `used[2] = 0`: skip.
- `used[3] = 1`: `days = 2`. `used[4] = 1`: `days = 3`.
- Then `used[9]`, `used[14]`, `used[18]` and `used[25]` are `1`: `days` becomes `4`, `5`, `6`, `7`.
- After the loop: `daily = 15 × 7 = 105`. Compare with `m = 299`: `105 < 299`, so the answer is `105 DAILY`.

```python
def choose_plan(d, m, used):
    days = 0
    for i in range(len(used)):
        if used[i] == 1:
            days += 1
    daily = d * days
    if daily < m:
        return daily, "DAILY"
    if m < daily:
        return m, "MONTHLY"
    return m, "SAME"
```

A wrong turn worth seeing: a first try often reads "the daily plan costs `d` per day" and writes `daily = d * 30`. On our example that gives `450`, which is more than `299`, so it prints `299 MONTHLY`. Kavya would pay almost three times too much! A second slip is `if daily < m: DAILY else: MONTHLY`. On the second example the bills tie at `300`, and this prints `300 MONTHLY`. **Lesson: read each rule word by word ("each day on which she uses data"), and when a story names three answers, write three branches.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we count only the boxes that hold `1`? Yes.
- Is the multiplication done in 64 bits? Yes, `d` and `days` are both `long long`.
- Are there three branches, with `SAME` last? Yes.
- In the `SAME` case, do we return the cost too? Yes, `m` (equal to `daily`).

[[code-tabs]]

Notice how short this part is. The real work was in reading the story.

## Testing / Reflection

Let's watch the code on the first sample: the counter grows on each day with data, and then the two bills are compared.

[[visual:phone-plan-dry-run]]

### What is the time complexity?

One pass over the 30 days, each step `O(1)`, so the time complexity is `O(30)`, which is constant. If the month had `n` days, it would be `O(n)`.

### What is the space complexity?

`O(1)` extra: a counter and two bills. The array `used` is the input.

### Interesting observations

- A story often hides a **count** inside a price. "Pay for each day you use" means "count, then multiply".
- Three possible answers need three branches. An `if/else` can only give two.
- A `0` cost is a real answer here, not a mistake.

### Common mistakes

- Pricing all 30 days for the daily plan.
- Printing `MONTHLY` (or `DAILY`) when the bills are equal.
- Keeping the bill in a 32-bit `int`. With `d = 999999999` and 3 data days the bill is `2999999997`, which wraps to a negative number in Java and looks like the cheaper plan.

### Edge cases our tests check

No data day, every day with data, ties at `1`, at `30` and at `10^9`, bills that differ by just `1`, and daily bills up to `3 × 10^10`.

### Interview follow-ups

- "Add a weekly plan of `w` for each block of 7 days." Now there are more choices to compare, and the same three-branch care applies.
- "Return the cheapest plan for each of `k` months." Wrap the same function in a loop.

**Reflection links a new idea to an old one: turning a story into code is mostly reading the rules carefully, and a count plus one multiplication is often the whole maths.**
