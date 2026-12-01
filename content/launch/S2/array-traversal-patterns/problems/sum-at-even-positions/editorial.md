## Problem

**We get the results of the day's orders, order 1 first. We must return the sum of the values at positions 2, 4, 6, ..., counting from 1, inside a function `sumAtEvenPositions(a)`.**

```text
Input                                    Output
10                                       1250
500 -200 300 800 -100 400 900 -350 250 600
```

Anu's orders are the 2nd, 4th, 6th, 8th and 10th: `-200 + 800 + 400 + (-350) + 600 = 1250`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is position 1 the first value?" sounds silly, but it decides which boxes you add.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **results**, order 1 first.
- **Positions count from 1**, the way people count. Boxes count from 0, the way arrays count. This is important.
- We add the values at **even positions**: 2, 4, 6, .... We skip the rest.
- We **return the sum**. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long sumAtEvenPositions(const vector<long long>& a) {
    long long total = 0;
    // add the values at positions 2, 4, 6, ...
    return total;
}
```

We don't know the loop yet. But we know the answer is one sum, and that it needs 64 bits.

### Questions about the list

- Can it be empty? **No**. There is at least 1 order.
- How long? **Up to 10^5 orders.**
- With 1 order, are there any even positions? **No**. The answer is `0`.

### Questions about the values

- Can a value be negative? **Yes**. A refund.
- How big? **From -10^9 to 10^9.** Each value fits in an `int`.
- How big can the sum be? **Up to 5·10^13.** There can be `50000` even positions with `10^9` each. That does **not** fit in an `int`, whose limit is `2147483647`.

> **Note:** The sum is the classic 64-bit trap from the lesson. Ask "how many values do I add, and how big is each?" Multiply the two, and compare with `2147483647`.

### Questions about the output

- Can the answer be negative? **Yes**, if Anu had more refunds than earnings.
- Can it be `0`? **Yes**: one order only, or results that cancel out.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
500 -200 300 800 -100 400 900 -350 250 600   ->  1250
```

**Why this example?** It has ten orders, so five even positions, with earnings and refunds mixed. The odd positions add up to something else (`1850`), so a mix-up shows at once.

```text
1000000000 1000000000 1000000000 1000000000 1000000000 1000000000   ->  3000000000
```

**Why this example?** Three even positions of `10^9` already pass the `int` limit. This example checks our data type.

```text
77                                           ->  0
```

**Why this example?** One order, and it is Ravi's. The loop must not add anything.

We will use the first example for our hand run. Five additions are enough to see the pattern.

Some observations:

- Position `p` lives in box `p - 1`. So positions `2, 4, 6, ...` are boxes **`1, 3, 5, ...`**: the **odd** boxes.
- So the loop starts at **box 1** and jumps by `2`: `i = 1, 3, 5, ...` while `i < n`.
- This is the sum pattern from the lesson, on every second box.

### Brute force

The most direct idea: count positions the human way, from `1` to `n`, and add an order when its position is even.

```python
total = 0
for pos in range(1, n + 1):
    if pos % 2 == 0:
        total += orders[pos - 1]
```

This is correct. It looks at every order and throws half of them away. It also mixes two ways of counting, with a `- 1` to slip on.

### Optimal

We let the loop jump straight to the boxes we need: start at `i = 1`, then `i += 2`.

```python
def sum_at_even_positions(a):
    total = 0
    for i in range(1, len(a), 2):
        total += a[i]
    return total
```

In C++ and Java this is `for (int i = 1; i < n; i += 2)`, with a `long long` or `long` total. Let's run it by hand on our ten orders, starting from index 0:

- `i = 0` is position 1, Ravi's order. The loop does not even visit it. `total = 0`.
- `i = 1` (position 2): `total = 0 + (-200) = -200`.
- `i = 3` (position 4): `total = -200 + 800 = 600`.
- `i = 5` (position 6): `total = 600 + 400 = 1000`.
- `i = 7` (position 8): `total = 1000 + (-350) = 650`.
- `i = 9` (position 10): `total = 650 + 600 = 1250`. Now `i = 11`, not `< 10`, so the loop stops.

The answer is `1250`, the same as the expected output.

A wrong turn worth seeing: "even positions" sounds like `i % 2 == 0`, so many people start at `i = 0`. That adds boxes `0, 2, 4, 6, 8`, which are positions 1, 3, 5, 7, 9: `500 + 300 + (-100) + 900 + 250 = 1850`. That is Ravi's total, not Anu's. Another slip is an `int` total: on the second example it wraps around after `2147483647` and prints `-1294967296`. **Lesson: before you write the loop, turn the words of the statement into box numbers. And size the sum by "how many times how big".**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop start at `i = 1` (position 2)? Yes.
- Does it jump by `2` and stop at `i < n`? Yes.
- Is the total 64-bit in C++ and Java? Yes.
- With one order, does it return `0`? Yes: `1 < 1` is false, so the loop never runs.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box is added and how the total moves.

[[visual:sum-at-even-positions-dry-run]]

### What is the time complexity?

The loop runs about `n / 2` times, one addition each, so the time complexity is `O(n)`. Reading the input is `O(n)` too.

### What is the space complexity?

`O(1)` extra: one total.

### Interesting observations

- People count from 1 and arrays count from 0. "Even position" means "odd box". Writing a small table (position 1 → box 0, position 2 → box 1) clears it up.
- A loop can **skip** with `i += 2` instead of testing every box with `%`.
- The sum pattern needs 64 bits as soon as "count × size" can pass `2147483647`.

### Common mistakes

- Starting at box 0, which adds the odd positions.
- An `int` total, which wraps around on big sums.
- Stopping at `i <= n`, which reads one box past the end when `n` is odd.

### Edge cases our tests check

One order, two orders, every value equal, only refunds, big values only at even positions, big values only at odd positions, sums just past the `int` limit, and long lists of `75000` orders.

### Interview follow-ups

- "Return Ravi's total and Anu's total together." One walk, `i` from `0`, and add `a[i]` to one of two totals by `i % 2`.
- "Who earned more?" Compare the two totals; both must be 64-bit.

**Reflection links a new idea to an old one: this is the sum pattern again, and the only new step is turning human positions into box numbers.**
