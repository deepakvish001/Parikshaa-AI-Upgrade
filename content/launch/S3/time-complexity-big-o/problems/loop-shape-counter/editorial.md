## Problem

**Farida ma'am writes 4 loop shapes on the board. Each has one line, `work()`, in the middle. For each question (a shape `c` and a size `n`), print how many times `work()` runs.**

```
Input:
4
A 5
B 5
C 5
D 5

Output:
5
25
3
15
```

For `n = 5`: shape A runs 5 times, shape B runs 5 · 5 = 25 times, shape C runs for i = 1, 2, 4 (3 times), and shape D runs 5 + 4 + 3 + 2 + 1 = 15 times.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first. This problem is really about one skill: counting the work a loop does without running it. That skill is the heart of Big-O.

> **Note:** In an interview, "how many times does this line run?" is the most common complexity question. The answer is a formula in `n`, and Big-O is just the biggest part of that formula.

Break the statement into parts:

- **Shape A** is one loop with `n` steps.
- **Shape B** is a loop inside a loop. Both run `n` steps.
- **Shape C** starts `i` at 1 and doubles it while `i ≤ n`.
- **Shape D** is a loop inside a loop, but the inner loop starts at `i`, so it gets shorter each row.

The shape of the solution, before we know it:

```
count(c, n) -> how many times work() runs
```

### Questions about the input

- How large can `n` be? **Up to 10^9.**
- Can `n` be 1? **Yes.** Every shape then runs exactly 1 time.
- How many questions? **1 to 100.**

### Questions about the output

- What is the biggest answer? Shape B with `n = 10^9` gives **10^18**.
- Does it fit in a 32-bit `int`? **No.** An `int` stops at 2147483647, about 2 · 10^9.
- Does it fit in `long long` (C++) or `long` (Java)? **Yes.** They go up to about 9.2 · 10^18.

Now we know the input, the output and two dangers: time (running 10^18 steps is impossible) and size (10^18 needs 64 bits).

## Coming Up With The Solution

Let's count each shape by hand for small `n`.

**Example 1:** shape A, `n = 4`. i takes 0, 1, 2, 3, so `work()` runs **4** times.

**Why this example?** It is the simplest loop. One loop of `n` steps does `n` units of work: O(n).

**Example 2:** shape B, `n = 4`. For each of the 4 values of `i`, the inner loop runs 4 times: 4 + 4 + 4 + 4 = **16** = 4².

**Why this example?** Nested full loops multiply. `n` rows of `n` is `n · n`: O(n²).

**Example 3:** shape D, `n = 4`. Row by row:

- i = 0: j goes 0, 1, 2, 3 → 4 runs.
- i = 1: j goes 1, 2, 3 → 3 runs.
- i = 2: j goes 2, 3 → 2 runs.
- i = 3: j goes 3 → 1 run.

Total 4 + 3 + 2 + 1 = **10**.

**Why this example?** It looks like shape B, but each row is 1 shorter. The total is the sum 1 + 2 + … + n.

**Example 4:** shape C, `n = 8`. i takes 1, 2, 4, 8, then 16 is above 8 and the loop stops. **4** runs.

**Why this example?** `n` is a power of two, so the last `i` is exactly `n`. The loop says `i <= n`, so that step counts. Programs that write `i < n` fail here.

Now let's turn each count into a formula.

**Shape D.** Write the sum twice, once forwards and once backwards:

```
 1   +   2   + ... +   n
 n   + (n-1) + ... +   1
```

Each column adds to `n + 1`, and there are `n` columns. So two copies make `n · (n + 1)`, and one copy is `n · (n + 1) / 2`. For `n = 4`: 4 · 5 / 2 = 10. It matches. Note that `n · (n + 1)` is always even, because one of two neighbours is even, so the division is exact.

**Shape C.** After `k` steps, `i = 2^k`. The loop runs for every `k` with `2^k ≤ n`. Those are `k = 0, 1, …, ⌊log₂ n⌋`, which is **⌊log₂ n⌋ + 1** values. For `n = 5`: 2^2 = 4 ≤ 5 < 8, so ⌊log₂ 5⌋ = 2 and the answer is 3. For `n = 10^9`: 2^29 = 536870912 ≤ 10^9 < 2^30, so the answer is 30.

Observations:

- A is O(n), B is O(n²), C is O(log n), D is O(n²). D does about half the work of B, but Big-O drops the `1/2`.
- Shape C is tiny: even for `n = 10^9` it is only 30 steps. Doubling reaches big numbers very fast.

### Brute force

Run the loops as written and add 1 at each `work()`:

```
runs = 0
run shape c with size n, adding 1 where work() is
print runs
```

This is always correct, and it is a good way to check your formulas for small `n`. The trouble is time. The verdict is Time Limit Exceeded. A computer does about 10^8 simple steps per second. Shape A with `n = 10^9` is already 10 seconds. Shape B is 10^18 steps, which is over 300 years.

> **Note:** "Correct but too slow" is still a failed submission. Before you code, multiply: (largest `n`) × (work per step). If it is far above 10^8, you need a better idea.

### Optimal

Count, don't run:

```
A: n
B: n * n
C: steps = 0; i = 1; while i <= n: steps += 1; i *= 2
D: n * (n + 1) / 2
```

A, B and D are one line each: O(1). For C we keep a tiny loop, because it runs at most 30 times; `__lg(n) + 1` in C++ also works, and so does `64 - Long.numberOfLeadingZeros(n)` in Java.

The second trap is size. A tempting shortcut is to read `n` as an `int`, since `n` itself fits, and store `n * n` in a `long long`. **But this gives the wrong answer!** If `n` is an `int`, then `n * n` is computed in 32 bits and wraps from `n = 46341` on, because 46341² = 2147488281 is just above 2147483647. Storing the result in a `long long` afterwards does not help. Read `n` as `long long` in C++ and `long` in Java. In JavaScript, use `BigInt`, since 10^18 is far above 2^53.

> **Note:** The type of `n * n` is the type of `n`. Make the operands 64-bit before you multiply, not after.

## Writing The Solution

Sanity checks before the code:

- Is `n` read into a **64-bit** variable (`long long`, `long`, `BigInt`)?
- Does shape C use `i <= n`, so that `n = 1` gives 1 and `n = 8` gives 4?
- Is shape D `n * (n + 1) / 2`, with the multiplication done before the division?
- Is the output built once and printed at the end?

[[code-tabs]]

## Testing / Reflection

Let's run the code on the first sample: all 4 shapes with `n = 5`.

[[visual:loop-shape-dry-run]]

**Time complexity:** O(1) for shapes A, B and D, O(log n) for shape C, so at most 30 · 100 steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Counting is Big-O.** We found the exact count first, then kept only its biggest part.
- **Nested loops are not always n².** Shape D is nested and still O(n²), but an inner loop that doubles (like shape C inside shape A) would be O(n log n).
- **Small work, big numbers.** Our program does almost no work, yet its answers have 19 digits. Time and size are separate questions.

Common mistakes:

- Running the loops (Time Limit Exceeded for big `n`).
- `int n` and then `n * n` (wrong from `n = 46341`).
- `i < n` in shape C (wrong whenever `n` is a power of two).

Related problems in this chapter: `stacked-cups-total` (the sum 1 + 2 + … + n again) and `halving-steps` from chapter 1 (the same count as shape C, seen from the other side).

Interview follow-ups:

- What if shape D's inner loop were `for j in 0 .. i-1`? Row i runs `i` times, so the total is 0 + 1 + … + (n − 1) = n · (n − 1) / 2.
- What if shape C multiplied by 3? Then it runs ⌊log₃ n⌋ + 1 times, still O(log n).

**Revision card:** A = n, B = n², C = ⌊log₂ n⌋ + 1, D = n · (n + 1) / 2; multiply in 64 bits.

**Count the work before you write the loop: that number is your verdict.**
