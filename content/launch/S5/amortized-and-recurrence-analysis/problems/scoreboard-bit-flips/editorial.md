## Problem

**A binary counter goes from `a` to `b`, one step at a time. A step from `x` to `x + 1` flips some bits. Count all the flips, for `b` up to `10^18`, without doing the steps.**

```text
Input              Output
2                  8
0 5                2
1 2
```

From 0 to 5 the steps flip 1, 2, 1, 3 and 1 bulbs: 8 in all. From 1 to 2, both bulbs change: 2.

## Understand The Problem

Let's not jump to code. The binary counter is the classic first example in every book on amortized analysis, because one step can be very expensive (from `0111...1` to `1000...0` every bulb changes) and yet the average step is cheap. This problem asks for the exact total, which is a nice way to see both facts in numbers.

> **Note:** In an interview, "how much does one increment of a binary counter cost?" has the same two answers as every amortized question: up to the number of bits for **one** step, and less than 2 **on average** over any run that starts at 0. Be ready to prove the second answer in two lines.

Let's break the statement into its **key parts**:

- The counter shows a number in **binary**; bulb `i` is worth `2^i`.
- One **step** adds 1. A **flip** is one bulb turning on or off.
- The counter goes from `a` to `b`, so there are exactly **`b - a` steps**, the steps out of `a, a + 1, ..., b - 1`.
- We print the **total flips**. For `a = b` that is 0.
- `b` can be `10^18`, so we cannot do the steps one by one.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long flipsFromZero(long long n) {
    // flips made while the counter goes 0 -> 1 -> 2 -> ... -> n
}
```

Why "from zero"? Because a count from `a` to `b` is a count from 0 to `b` minus a count from 0 to `a`. We will only need one function.

### Questions about the input

- Can `a` be 0? **Yes.** Then the answer is `flipsFromZero(b)`.
- Can `a = b`? **Yes.** No step, answer 0.
- How big is `b`? **Up to `10^18`**, which needs about 60 bulbs.

### Questions about the output

- How big can the answer be? From 0 to `10^18` it is just under `2 · 10^18`. That fits in a signed 64-bit integer (up to about `9.2 · 10^18`), but not in 32 bits.
- Do we count the bulbs that are on at the end? **No**, we count changes.

### Questions about one step

- Which bulbs change from `x` to `x + 1`? The **trailing 1-bits** of `x` turn off, and the next 0-bit turns on. So a step costs "trailing ones of `x`" + 1.
- For example `x = 3 = 011`: two trailing ones, so 3 flips. `x = 4 = 100`: no trailing ones, so 1 flip.

### Questions about the method

- May we simulate the steps? **Only as a checker.** `10^18` steps are far too many.
- Do we need the bits of `a` and `b`? Only through a loop over the powers of two, at most 60 of them.
- Can one formula serve both `a` and `b`? **Yes**, a count from 0, used twice.

Let's restate the task in our own words: **add up "trailing ones + 1" for every `x` from `a` to `b - 1`, without visiting every `x`.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first and list every step.

```text
x -> x+1     binary            flips
0 -> 1       000 -> 001        1
1 -> 2       001 -> 010        2
2 -> 3       010 -> 011        1
3 -> 4       011 -> 100        3
4 -> 5       100 -> 101        1
                         total 8
```

**Why this example?** It is the first sample. The costs jump around, 1, 2, 1, 3, 1, but the total, 8 for 5 steps, is less than 2 per step.

```text
1023 -> 1024     01111111111 -> 10000000000     11 flips
```

**Why this example?** It is the most expensive kind of step: ten trailing ones, so eleven bulbs change at once. One step can be expensive.

```text
7 -> 7     no step     0 flips
```

**Why this example?** The empty case: `a = b` means no step was made.

Some observations:

- The steps are **not** equally expensive, so "steps × something" cannot be the answer.
- But look at **one bulb** instead of one step. The bulb worth 1 changes at **every** step. The bulb worth 2 changes at every **second** step. The bulb worth 4 at every fourth step.

### Brute force

The direct idea does every step:

```python
flips = 0
for x in range(a, b):
    ones = 0
    while (x >> ones) & 1:
        ones += 1
    flips += ones + 1
```

Let's run the inner loop for `x = 3`, binary `011`: bit 0 is 1, bit 1 is 1, bit 2 is 0, so `ones = 2` and the step costs 3. For `x = 4`, binary `100`: bit 0 is already 0, so `ones = 0` and the step costs 1. The loop finds exactly the rule "trailing ones + 1".

It is correct, and we keep it as a checker. But `b - a` can be `10^18` steps. Even at a billion steps per second, that is more than 30 years. The brute force spends its time on the cheap steps: half of them cost 1, and it still has to visit each one to learn that.

### Optimal

Turn the counting around. Count, for each bulb, how many times **it** changes.

The bulb worth `2^i` shows bit `i` of the counter. Bit `i` follows a simple pattern as the counter goes up: it stays 0 for `2^i` numbers, then 1 for `2^i` numbers, then 0 again, and so on. So it changes once every `2^i` steps. Going from 0 to `n`, the number of changes of bit `i` is the number of multiples of `2^i` in `1, 2, ..., n`, which is `n / 2^i` (integer division):

```text
n = 5:
bulb 1 (i = 0): changes at 1, 2, 3, 4, 5    5 // 1 = 5 times
bulb 2 (i = 1): changes at 2, 4             5 // 2 = 2 times
bulb 4 (i = 2): changes at 4                5 // 4 = 1 time
bulb 8 (i = 3): never                       5 // 8 = 0
total: 5 + 2 + 1 = 8
```

Here "changes at 4" means "during the step that ends at 4". Every step that ends at a multiple of `2^i` changes bit `i`, because that is where the block of `2^i` zeros or ones ends.

Let's see the pattern in a table. Write the counter from 0 to 8, one column per bulb, and mark a change with `*`:

```text
n    bulb 4   bulb 2   bulb 1
0    0        0        0
1    0        0        1 *
2    0        1 *      0 *
3    0        1        1 *
4    1 *      0 *      0 *
5    1        0        1 *
6    1        1 *      0 *
7    1        1        1 *
8    0 *      0 *      0 *      (and bulb 8 turns on *)
```

Read the columns. Bulb 1 changes on every row. Bulb 2 changes on rows 2, 4, 6, 8: every second row. Bulb 4 on rows 4 and 8. Bulb 8 on row 8. Up to `n = 8` that is `8 + 4 + 2 + 1 = 15` changes, and the rows of the table add up to the same 15. Counting by columns is the whole trick: each column has a fixed rhythm, so its count is one division.

So:

```python
def flips_from_zero(n):
    total = 0
    step = 1
    while step <= n:
        total += n // step
        step *= 2
    return total
```

and the answer for a pair is `flips_from_zero(b) - flips_from_zero(a)`. The loop runs once per bulb that is ever used, at most about 60 times.

Let's run it by hand on the first sample, from the first pair:

```text
pair 0 5:  F(5): step 1 -> +5, step 2 -> +2, step 4 -> +1, step 8 > 5 stop  = 8
           F(0): step 1 > 0 stop                                           = 0
           answer 8 - 0 = 8
pair 1 2:  F(2): step 1 -> +2, step 2 -> +1, step 4 > 2 stop                = 3
           F(1): step 1 -> +1, step 2 > 1 stop                              = 1
           answer 3 - 1 = 2
```

Both match the expected output `8 2`. Four short loops replaced six steps here, and they would replace `10^18` steps just as easily.

Before trusting a formula, try it on numbers you can check by hand. `F(1) = 1`: one step, one flip. `F(2) = 2 + 1 = 3`: the steps cost 1 and 2. `F(3) = 3 + 1 = 4`: costs 1, 2, 1. `F(4) = 4 + 2 + 1 = 7`: costs 1, 2, 1, 3. Each value is the previous one plus the cost of one more step, exactly as the table of steps says.

Why is the difference right? `flipsFromZero(b)` counts the steps out of `0, 1, ..., b - 1`; `flipsFromZero(a)` counts the steps out of `0, 1, ..., a - 1`. Their difference is exactly the steps out of `a, ..., b - 1`, the steps from `a` to `b`. This is the same idea as prefix sums over an array: a range total is a difference of two totals from the start.

One more check, on the most expensive single step of the second sample, `1023 -> 1024`:

```text
F(1024) = 1024 + 512 + 256 + ... + 2 + 1                = 2047
F(1023) = 1023 + 511 + 255 + 127 + 63 + 31 + 15 + 7 + 3 + 1 = 2036
answer  = 2047 - 2036 = 11
```

Eleven, as we found by looking at the bits. The formula does not know that this step is special; the difference of two totals finds it anyway.

A wrong turn worth seeing: "from `a` to `b` means `a`, `a + 1`, ..., `b`, so there are `b - a + 1` of them". That counts numbers, not steps.

```python
answer = flips_from_zero(b + 1) - flips_from_zero(a)     # one step too many
```

For the pair `1 2` it counts the steps `1 -> 2` and `2 -> 3`, and prints 3 instead of 2. For `7 7` it prints 4 instead of 0. **Lesson: when you count steps between two states, there are `b - a` of them, not `b - a + 1`. Decide whether you count the fence or the posts before you write the formula.**

> **Note:** The formula also has a closed form: `n + n/2 + n/4 + ... = 2n - popcount(n)`, where `popcount(n)` is the number of 1-bits of `n`. You do not need it here, the loop is already only 60 steps, but it shows at once that `flipsFromZero(n) < 2n`. For example `F(5) = 10 - 2 = 8` and `F(1000000) = 2000000 - 7 = 1999993`, the second sample.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop stop when `step > n`, so `F(0) = 0`? Yes.
- Is `step` 64-bit? Yes; it never passes `2n ≤ 2 · 10^18`, which fits.
- Is the total 64-bit? Yes; `F(10^18)` is just under `2 · 10^18`.
- Is the answer `F(b) - F(a)`, not `F(b + 1) - F(a)`? Yes.
- In JavaScript the numbers pass `2^53`, so we use `BigInt`.

[[code-tabs]]

Notice how short this part is. The real work was in turning the counting around: from "how many bulbs change in each step" to "how many steps change each bulb". Once the question is turned around, every bulb has a simple rhythm, and a rhythm can be counted with one division instead of a simulation.

## Testing / Reflection

Let's watch the code on the first sample: four calls of `flipsFromZero`, each adding one term per bulb. Watch `step` double from frame to frame, and the terms `n // step` shrink by about half each time: that halving is why the total stays below `2n`.

[[visual:bit-flips-dry-run]]

### What is the time complexity?

`flipsFromZero(n)` loops once per power of two up to `n`, about `log2 n ≤ 60` times. Two calls per pair, so the time complexity is `O(t · log b)`, about `1.2 · 10^6` small steps for `10^4` pairs. The brute force is `O(b - a)` per pair.

### What is the space complexity?

`O(1)`.

### The amortized view

This problem is the binary counter of every amortized-analysis chapter, with exact numbers:

- **Aggregate method.** We just added the flips of all steps: `F(n) = n + n/2 + n/4 + ... < 2n`. So `n` steps from 0 cost less than `2n` flips, less than 2 per step on average, even though one step can cost 60.
- **Bank method.** Let every step pay 2 coins: 1 for the bulb it turns **on** (each step turns on exactly one bulb), and 1 left on that bulb. When a later step turns the bulb **off**, it uses the coin on the bulb. Every bulb that is on carries one coin, so the bank never goes below 0, and `n` steps cost at most `2n`.
- **Potential.** Let `Φ` be the number of bulbs that are on. A step that turns off `k` bulbs and on 1 costs `k + 1`, and `Φ` changes by `1 - k`. Real cost plus change is `k + 1 + 1 - k = 2`, every time.

Notice that all three need a run that **starts at 0**, or at least they bound the flips **minus** the bulbs that start on. Starting at `a = 2^60 - 1` (all bulbs on), one single step costs 61. The amortized bound is about long runs.

### Why the brute force is hopeless, in numbers

The anti tests have `10^4` pairs with `a = 0` and `b` up to `10^18`. The step-by-step loop would make about `5 · 10^21` steps in total. A computer that does `10^9` simple steps per second would need more than a hundred thousand years. The formula needs about 60 steps per call, `1.2 · 10^6` steps in all, which is a few milliseconds. This is the gap between "simulate the operations" and "count what each operation touches".

### Where this idea comes back

The doubling dynamic array of the lesson is the same series in disguise: the copies at sizes 1, 2, 4, ... add up to less than `2n`, just like `n + n/2 + n/4 + ...`. The monotonic stack's "each index is pushed once and popped once" is also a count by items instead of by operations. Whenever an operation's cost jumps around, ask: **what does each operation touch, and how many times in total is each thing touched?** If every thing is touched a fixed number of times, or a number of times that shrinks fast, the total is small.

### Interesting observations

- `F(b) - F(a)` is at most `2(b - a) + 60`: a long range costs about 2 flips per step, a short range can cost more per step.
- A step from an even number always flips exactly 1 bulb. Half of all steps cost 1.
- `F(2^k) = 2^(k+1) - 1`: from 0 to a power of two, every bulb but one is on and off again.
- The answer never depends on how many bulbs exist, as long as there are enough.
- The answers grow almost exactly like `2(b - a)`: the `- popcount` part of the closed form is at most 60, tiny next to `10^18`. So a quick sanity check for any big answer is "about twice the number of steps".

### Common mistakes

- Counting `b - a + 1` steps.
- An `int` total: wrong as soon as `b` passes about `1.07 · 10^9`, because `F(b)` is about `2b`. Even `F(b) - F(a)` for a small range is wrong then, since both totals overflow before they are subtracted.
- An `int` step that overflows at `2^31`, so the loop never ends or ends too early.
- Using floating point `n / 2^i` and rounding: wrong for big `n`.
- Doing the steps one by one: correct, far too slow.

### How to test your own code

Run the brute force for all pairs with `0 ≤ a ≤ b ≤ 200` (about 20000 pairs) and compare. Then check the closed form `2n - popcount(n)` against your `flipsFromZero(n)` for a few huge `n`. Finally, check that the pair `2^k - 1` and `2^k` gives `k + 1` for every `k` up to 59.

### Edge cases our tests check

`a = b`, `a = 0`, single steps into powers of two (`3 4`, `7 8`, `1023 1024`, `2^59 - 1` to `2^59`), single steps from even numbers, ranges across `2^31`, `0` to `10^18`, and `10^4` random pairs up to `10^18`.

### Interview follow-ups

- "Add a reset operation that turns every bulb off." It costs the number of bulbs that are on, which the bank has already paid for, so increments and resets together still cost `O(1)` amortized.
- "Allow decrements too." Then the amortized bound breaks: `2^k - 1 -> 2^k -> 2^k - 1 -> ...` costs `k + 1` every step.
- "What about a decimal counter?" Digit `i` changes `n / 10^i` times, so the same idea gives `n + n/10 + n/100 + ...`, less than `1.12n`.
- "Each bulb `i` costs `w_i` to flip." Then the answer is the sum of `w_i · (b / 2^i - a / 2^i)`: the same counting per bulb, now with a weight.
- "Which single step between `a` and `b` is the most expensive?" The step into the multiple of the largest power of two in the range: find the largest `k` with a multiple of `2^k` in `(a, b]`.

**Reflection: counting step by step sees a jumpy cost of 1, 2, 1, 3, 1; counting bulb by bulb sees a calm series `n + n/2 + n/4 + ...`. Changing what you count, from operations to the things they touch, is the heart of the aggregate method, and it turns a `10^18`-step simulation into a 60-step loop.**
