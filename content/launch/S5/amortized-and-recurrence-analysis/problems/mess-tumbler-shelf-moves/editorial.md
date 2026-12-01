## Problem

**A shelf starts with `c` slots. When a tumbler comes and the shelf is full, every tumbler moves to a new shelf with `k` more slots. After `n` tumblers, how many moves happened in total? Answer `t` days, each in `O(1)`.**

```text
Input              Output
4                  9
5 2 1              0
3 4 2              18
10 3 3             7
8 7 5
```

Day 1: changes at tumblers 3, 4 and 5 move 2, 3 and 4 tumblers, so 9. Day 2: everything fits, so 0. Day 3: changes at tumblers 4, 7 and 10 move 3, 6 and 9, so 18. Day 4: one change moves 7.

## Understand The Problem

Let's not jump to code. This problem looks like a simulation, but the numbers tell us that a simulation will not finish. So we first need to understand exactly **when** a move happens.

> **Note:** In an interview, the question "when exactly does the expensive step happen?" is worth more than any code. Here the answer is "when a tumbler arrives and the shelf is already full", and the word **arrives** decides the whole off-by-one.

Let's break the statement into its **key parts**:

- The shelf starts **empty** with `c` slots.
- Tumblers come **one at a time**, `n` of them.
- A change happens only when a tumbler **arrives** and finds the shelf **full**.
- A change **moves every tumbler** that is on the old shelf: if the old shelf had `cap` slots, that is `cap` moves.
- The new shelf has `cap + k` slots. So the sizes are `c`, `c + k`, `c + 2k`, and so on.
- We print the **total moves**, not the number of changes.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long totalMoves(long long n, long long c, long long k) {
    // return the moves of one day:
    // shelves of size c, c + k, c + 2k, ... ; each change moves a full shelf
}
```

We don't know the inside yet. But we know it takes three numbers and returns one number that can be very big.

### Questions about the input

- Can `n` be smaller than `c`? **Yes.** Then everything fits and the answer is 0.
- Can `n` be exactly `c`? **Yes.** The shelf is full at the end of the day, but no one else arrives, so the answer is still 0.
- Can `k` be 1? **Yes.** Then the shelf grows very slowly and there are many changes.
- How big are the numbers? **Up to `10^9` each**, and up to `10^4` days.

### Questions about the output

- How big can the answer be? With `c = 1`, `k = 1` and `n = 10^9` the moves are `1 + 2 + ... + 999999999`, which is `499999999500000000`. That is about `5 · 10^17`. **A 32-bit `int` overflows; we need 64-bit.**
- Do we print the final shelf size too? **No**, only the moves.

### Questions about the rule

- Does a change move only the new tumbler? **No.** It moves **every** tumbler on the old shelf. That is why it is expensive.
- Does the new shelf have `k` slots or `cap + k` slots? **`cap + k`.** It is the old size plus `k`, so the sizes keep growing.
- Can two changes happen for one tumbler? **No.** The new shelf has at least one free slot, because `k ≥ 1`.
- Are the days connected? **No.** Every day starts again with an empty shelf of `c` slots.

Let's restate the task in our own words: **list the shelf sizes `c, c + k, c + 2k, ...`, keep only the sizes that are at most `n - 1`, and add them up.** If we can say the problem in one sentence like this, we are ready to look for a fast way to do it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first and write every shelf down.

```text
n = 5, c = 2, k = 1
shelves:  2 -> 3 -> 4 -> 5
changes when tumbler 3, 4, 5 arrive
moves:    2 + 3 + 4 = 9
```

**Why this example?** It is the first sample. It shows that each change moves a **whole full shelf**, and that the moves grow by `k` every time.

```text
n = 7, c = 3, k = 4
shelves:  3 -> 7
change when tumbler 4 arrives (3 moves)
tumbler 7 fills the shelf of 7 exactly; nobody comes after it
moves:    3
```

**Why this example?** It is the off-by-one trap. The shelf of 7 is **full** at the end, but there is no tumbler 8, so it is never changed. With `n = 8` the answer would be `3 + 7 = 10`.

```text
n = 3, c = 4, k = 2
the shelf of 4 never fills
moves:    0
```

**Why this example?** It is the empty case: when `n ≤ c`, no change happens at all.

Some observations:

- The shelf sizes are an **arithmetic sequence**: `c`, `c + k`, `c + 2k`, ...
- A shelf of size `cap` is changed exactly when tumbler number `cap + 1` arrives. That tumbler exists only if `cap + 1 ≤ n`, that is **`cap ≤ n - 1`**.
- So the moves are the sum of all sizes in the sequence that are **at most `n - 1`**.

### Brute force

The direct idea is to walk the shelves one by one:

```python
cap = c
moves = 0
while cap < n:      # tumbler cap + 1 exists, so this shelf is changed
    moves += cap
    cap += k
```

It is correct. The condition `cap < n` is the same as `cap ≤ n - 1`, which is our observation. But how many rounds does it make? About `n / k`. With `k = 1` and `n = 10^9` that is a billion rounds for **one** line, and there are up to `10^4` lines. That is far too slow.

Still, the brute force is useful. Let's run it on day 3 (`n = 10`, `c = 3`, `k = 3`) and watch which shelves it adds:

```text
cap = 3:   3 < 10, so add 3    -> moves = 3,  cap = 6
cap = 6:   6 < 10, so add 6    -> moves = 9,  cap = 9
cap = 9:   9 < 10, so add 9    -> moves = 18, cap = 12
cap = 12: 12 < 10 is false     -> stop, answer 18
```

The loop added `3`, `6` and `9`: the first three terms of the sequence `3, 6, 9, 12, ...`. The only question the loop really answers is "how many terms, and what is their sum?". That is a question about an arithmetic series, and a series has a formula. We will also keep this loop as our **checker**: on small inputs, its answer must equal the formula's answer.

The simulation is honest, but it pays for every change separately. Let's add the whole series in one step.

### Optimal

Let `m` be the number of changes. The changed shelves are `c`, `c + k`, ..., `c + (m - 1)k`, and the last one must still be at most `n - 1`:

```text
c + (m - 1) · k ≤ n - 1
(m - 1) · k ≤ n - 1 - c
m - 1 = (n - 1 - c) / k        (integer division, rounds down)
m = (n - 1 - c) / k + 1
```

This works only when `n - 1 - c ≥ 0`, that is `n > c`. When `n ≤ c` there are no changes and the answer is 0. We must check this first: in C++ and Java, `(n - 1 - c) / k` with a negative top rounds **toward zero**, so `(-1) / 5` is `0` and `m` would wrongly become 1.

Where does the `+ 1` come from? Counting the terms of a sequence is a classic off-by-one. The terms are numbered `0, 1, ..., m - 1`, so the largest index is `m - 1`, and the count is one more than the largest index. Check it on day 3: the changed shelves are `3, 6, 9`, the largest index is `(10 - 1 - 3) / 3 = 2`, and the count is `2 + 1 = 3`. The same rule tells you that a fence of 10 metres with a post every metre has 11 posts.

Now add the arithmetic series:

```text
moves = c + (c + k) + (c + 2k) + ... + (c + (m - 1)k)
      = m · c + k · (0 + 1 + ... + (m - 1))
      = m · c + k · m · (m - 1) / 2
```

The product `m · (m - 1)` is always even, so the division by 2 is exact. Here is the whole function:

```python
def total_moves(n, c, k):
    if n <= c:
        return 0
    m = (n - 1 - c) // k + 1
    return m * c + k * m * (m - 1) // 2
```

Let's run it by hand on all four days of the first sample, from the first line:

```text
day 1: n = 5,  c = 2, k = 1:  m = (5 - 1 - 2) / 1 + 1 = 3;  moves = 3·2 + 1·3·2/2 = 6 + 3 = 9
day 2: n = 3,  c = 4, k = 2:  n <= c, so 0
day 3: n = 10, c = 3, k = 3:  m = (10 - 1 - 3) / 3 + 1 = 3; moves = 3·3 + 3·3·2/2 = 9 + 9 = 18
day 4: n = 8,  c = 7, k = 5:  m = (8 - 1 - 7) / 5 + 1 = 1;  moves = 1·7 + 0 = 7
```

All four match `9 0 18 7`.

Let's also compare the formula with the brute force for one shelf rule and every small `n`. Take `c = 2` and `k = 1`, so the shelves are `2, 3, 4, 5, ...`:

```text
n   changed shelves (cap <= n - 1)   m   formula m·2 + m(m-1)/2   brute
1   none                             0   0                        0
2   none                             0   0                        0
3   2                                1   2                        2
4   2, 3                             2   4 + 1 = 5                5
5   2, 3, 4                          3   6 + 3 = 9                9
6   2, 3, 4, 5                       4   8 + 6 = 14               14
```

Every row agrees. Notice the jumps: going from `n = 5` to `n = 6` adds 5 moves, a whole shelf, for one more tumbler. The cost of one tumbler is not fixed; it depends on whether it finds the shelf full.

A wrong turn worth seeing: "the shelf is changed when it becomes full". Then the condition is `cap ≤ n` instead of `cap ≤ n - 1`:

```python
def total_moves(n, c, k):
    if n < c:
        return 0
    m = (n - c) // k + 1
    return m * c + k * m * (m - 1) // 2
```

For `n = 5, c = 2, k = 1` it gives `m = 4` and `2 + 3 + 4 + 5 = 14`, not 9. For `n = c` it moves a whole shelf although nobody arrived. **Lesson: the expensive step happens when the next item comes, not when the container becomes full. Write the exact moment down before you write the formula.**

The second trap is the size. Let's check the biggest case: `c = 1`, `k = 1`, `n = 10^9`. Then `m = 999999999` and `k · m · (m - 1)` is about `10^18`. That fits in a signed 64-bit integer (up to about `9.2 · 10^18`), but not in a 32-bit `int`. In fact the total already passes `2147483647` at `n = 65537` with `c = k = 1`.

> **Note:** Is the middle product `k · m · (m - 1)` safe for every input, not just this one? Since `m - 1 ≤ (n - 1 - c) / k`, we get `k · (m - 1) ≤ n`, so `k · m · (m - 1) ≤ n · m ≤ 10^9 · 10^9 = 10^18`. Always check the biggest **intermediate** value, not only the final answer.

## Writing The Solution

If the examples and the formula are done, this part is easy. Some sanity checks before we write:

- Do we return 0 when `n ≤ c`, **before** the division? Yes, so a negative top never reaches `/`.
- Is the count `(n - 1 - c) / k + 1`, with `n - 1` (the tumbler that arrives) and not `n`? Yes.
- Are `n`, `c`, `k`, `m` and the result **64-bit**? Yes: `long long` in C++ and C, `long` in Java. In JavaScript the answer can pass `2^53`, so we use `BigInt`.
- Is the order `k * m * (m - 1) / 2`, multiplying before dividing? Yes; `m · (m - 1)` is even, so nothing is lost.

[[code-tabs]]

Notice how short this part is. The real work was in finding the exact moment of a change.

## Testing / Reflection

Let's watch the code on the first sample: day 2 stops at the first check, and the other days compute `m` and then the series.

[[visual:tumbler-dry-run]]

### What is the time complexity?

Each day is a few multiplications and one division, so `O(1)` per day. The time complexity of the whole program is `O(t)`, at most `10^4` days. The brute force walks `O(n / k)` shelves per day, up to about `10^13` rounds over all days.

### What is the space complexity?

`O(1)`: a few numbers per day. We never store the shelves.

### Why is +k growth a bad idea for a real array?

This problem is a real lesson about dynamic arrays. A vector that grows by a fixed `k` copies `c + (c + k) + ...` items, which is about `n^2 / (2k)` for `n` pushes. Divide by `n`: each push costs about `n / (2k)` copies **on average**. That average grows with `n`, so a push is **not** amortized `O(1)`. For `n = 10^9`, `c = 1`, `k = 1000` (day 1 of the second sample) there are about `5 · 10^14` moves, half a million per tumbler.

Compare it with a shelf that **doubles**. The sizes are `c`, `2c`, `4c`, ..., and the moves are `c + 2c + 4c + ...` up to `n - 1`, which is less than `2n`. That is fewer than 2 moves per tumbler, however big `n` is. This is the aggregate method of the lesson: add up all the expensive steps in the whole run, then divide by the number of operations.

### A check with the bank of coins

The lesson's bank method gives one more way to see why this growth rule is expensive. Suppose every tumbler pays a fixed fee of `P` coins when it arrives, and every move is paid from the bank. For doubling shelves, a fee of 3 coins is always enough. Can a fixed fee be enough for +k shelves?

Look at the shelf of size `cap`. It is filled by the tumblers that arrived since the last change, which is only `k` of them (the last shelf had `cap - k` slots). Those `k` tumblers paid `k · P` coins together. The change of this shelf costs `cap` moves. For the bank to stay above 0 for ever, we would need `k · P ≥ cap` for every shelf, but `cap` keeps growing while `k · P` stays the same. So **no fixed fee works**: sooner or later the bank goes below 0. This is the same fact as the `n^2 / (2k)` total, seen one change at a time.

### Interesting observations

- The answer depends only on **which shelves are ever full when someone arrives**, so it is a sum over a short description of the run, not over the tumblers.
- `n` tumblers that **exactly** fill a shelf and `n + 1` tumblers can give very different answers: the extra tumbler pays for a whole shelf.
- For a fixed `n`, a bigger `k` always means fewer moves, and the biggest possible `k` gives at most one change.
- The number of changes `m` is at most about `n / k`, but the moves are about `m^2 · k / 2`. The count of expensive steps grows linearly, their total grows quadratically: each change is a little more expensive than the one before it.

### Common mistakes

- Changing the shelf when it becomes full: one change too many whenever `n` exactly fills a shelf.
- Forgetting the `n ≤ c` case: in C++ and Java, `(n - 1 - c) / k` rounds toward zero, so for `n = 3, c = 4` it gives `m = 1` and a wrong answer 4.
- `int` for the total: wrong as soon as it passes `2147483647`.
- Dividing before multiplying: `k * (m * (m - 1) / 2)` is fine, but `k / 2 * m * (m - 1)` loses half of an odd `k`.
- Looping over the shelves: correct, but too slow for `k = 1`.
- Reading the numbers as `int` in Java or C and only the answer as `long`: the inputs fit, but `m * c` is computed in `int` before it is stored, and it overflows.

### How to test your own code

Before you submit, compare your formula with the brute-force loop on every small input: for example all `n`, `c`, `k` from 1 to 30. That is only 27000 lines, and the loop is fast for them. If even one line differs, print it and run both by hand. Most bugs of this problem show up at `n = c`, `n = c + 1`, or at an `n` that exactly fills a later shelf, and such a check finds all of them in a second.

### Edge cases our tests check

`n ≤ c` (no change), `n = c` and `n = c + 1`, `n` exactly filling a later shelf and one tumbler more, a huge `k` (one change), `c = k = 1` (the biggest answers), totals just above `2147483647`, and `10^4` days with the largest numbers.

### Interview follow-ups

- "Print the final shelf size too." It is `c + m · k` when `n > c`, else `c`.
- "What if every new shelf is **twice** as big?" Loop over the sizes `c, 2c, 4c, ...` while they are at most `n - 1`. There are only about 30 of them for `n ≤ 10^9`.
- "What does each push cost on average?" Divide the moves by `n`. With +k growth it grows like `n / (2k)`; with doubling it stays below 2.
- "Which `k` makes the total at most a budget `B`?" The total gets smaller as `k` grows, so binary search on `k` from 1 to `n` and use the formula as the test. That is about 30 steps of `O(1)` work.
- "What if Raju bhaiya also takes tumblers away?" Then the shelf may also shrink, and the order of the operations matters. A shrink rule must be chosen carefully, or a push and a pop at the edge can each pay a whole shelf. The problem `thali-rack-bulk-resize` in this chapter is about exactly that.

**Reflection: the simulation and the formula count the same thing, the shelves that are full when a tumbler arrives. The loop meets them one by one; the formula sees that they form an arithmetic series and adds them in one step. Finding the exact moment of the expensive step is what makes both of them right.**
