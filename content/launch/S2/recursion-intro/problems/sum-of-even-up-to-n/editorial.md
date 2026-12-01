## Problem

**For each `n`, print `2 + 4 + ... ` up to `n`: the sum of every even number from 2 to `n`. Write it as a recursive function `evenSum(n)`.**

```text
Input    Output
3        12
7        6
4        0
1
```

For `7` the even numbers are 2, 4 and 6, so the answer is `12`. For `4` it is `2 + 4 = 6`. For `1` there is no even number, so `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In a recursion problem the answers tell you the base case and the size of each step.

Let's break the statement into its **key parts**:

- We get `t` **lanes**; each one is a single number `n`.
- We add **only the even numbers** from 2 to `n`. An odd `n` is **not** added.
- We print **one answer per lane**, in the input order.
- The function `evenSum` must be **recursive**: it answers `n` with the help of a smaller `n`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long evenSum(int n) {
    // base case: no even number left
    // odd n: same answer as a smaller n
    // even n: n plus the answer for a smaller n
}
```

We don't know every line yet. But we know it takes one number and returns one number, and that it calls itself.

### Questions about the input

- Can `n` be 1? **Yes**, and then the answer is `0`.
- Can `n` be odd? **Yes**, about half the time.
- How big can `n` be? **5000.** The answer for 5000 is `6252500`, which fits in `int`, but `long long` / `long` is a safe habit.
- How many lanes? **Up to 1000.**

### Questions about the output

- One number per line.
- Can the answer be 0? **Yes**, for `n = 1`.

> **Note:** "Is `n` itself added?" is the most important question here. It is added only when it is even. One wrong word in your head gives a wrong answer for every odd `n`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 4   ->  2 + 4 = 6
```

**Why this example?** It is a small even `n`. It shows the main rule: an even `n` is added, then we look at the even numbers below it.

```text
n = 7   ->  2 + 4 + 6 = 12
```

**Why this example?** It is odd. 7 is not added, and the answer is the same as for 6. This is where most wrong answers come from.

```text
n = 1   ->  0
```

**Why this example?** There is no even number at all. It tells us what the base case must return.

We will use `n = 7` for the hand run: it uses all three parts of the function.

Some observations:

- `evenSum(7) = evenSum(6)`: an odd number changes nothing.
- `evenSum(6) = 6 + evenSum(4)`: an even number is added, and the next even number below it is `n − 2`.
- Every call gets smaller, so the calls must reach a number below 2.

### Brute force

The most direct idea: walk every number from 1 to `n` with a loop, and add the even ones.

```python
total = 0
for x in range(1, n + 1):
    if x % 2 == 0:
        total += x
```

This is correct and fast enough here. But this chapter is about recursion, so let's write the same sum as a function that calls itself.

### Optimal

Let's use the **leap of faith**: suppose `evenSum` already works for every number smaller than `n`. How do we answer `n`?

- If `n < 2`: there is nothing to add. **Base case: return 0.** This covers both 0 and 1.
- If `n` is odd: `n` is not added, so **return `evenSum(n − 1)`**. `n − 1` is even.
- If `n` is even: **return `n + evenSum(n − 2)`**. Trust the smaller call to add `2 + 4 + ... + (n − 2)`.

```python
def even_sum(n):
    if n < 2:
        return 0
    if n % 2 == 1:
        return even_sum(n - 1)
    return n + even_sum(n - 2)
```

Let's run it by hand on `n = 7` and draw the call stack. Each frame waits for the one above it:

```text
even_sum(7)  odd, waits for even_sum(6)
  even_sum(6)  waits for even_sum(4)
    even_sum(4)  waits for even_sum(2)
      even_sum(2)  waits for even_sum(0)
        even_sum(0)  base case, returns 0
      even_sum(2)  returns 2 + 0 = 2
    even_sum(4)  returns 4 + 2 = 6
  even_sum(6)  returns 6 + 6 = 12
even_sum(7)  returns 12
```

The additions happen **on the way back up**: each frame adds its own `n` to the answer that came back.

> **Note:** Why `n < 2`? It covers every smallest input at once: 0 (reached from 2) and 1 (a real input). A base case like `n == 2` misses them: `even_sum(1)` goes to `even_sum(0)`, then `even_sum(-2)`, and never stops.

A wrong turn worth seeing: a quick version is "add `n`, then call `n − 1`".

```python
def even_sum(n):
    if n == 0:
        return 0
    return n + even_sum(n - 1)
```

For `n = 4` this gives `4 + 3 + 2 + 1 = 10`, not 6: it adds the odd numbers too. Another quick version adds `n` even when it is odd, so `7` gives `7 + 6 + 4 + 2 = 19`. **Lesson: decide what one call adds, and check it on an odd and an even example.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case cover **both** 0 and 1? Yes, `n < 2`.
- Does the odd path **skip** `n`? Yes, it returns `evenSum(n − 1)` with nothing added.
- Does the even path step by **2**? Yes, `n − 2`.
- Is the depth safe? At most about 2501 frames for `n = 5000`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the base case, the odd skip, and each addition on the way back.

[[visual:even-sum-dry-run]]

### What is the time complexity?

One call for each even number up to `n`, plus at most one odd call: about `n / 2` calls, each doing `O(1)` work. So the time complexity is `O(n)` per lane and `O(t · n)` overall, at most about 2.5 million calls.

### What is the space complexity?

The stack holds about `n / 2` frames at its deepest, so `O(n)`. A loop would use `O(1)`.

### Interesting observations

- The odd case does not add anything; it only **moves** to an even number. After that, every step is `n − 2`.
- There is a formula: if `m = n / 2` (rounded down), the answer is `m · (m + 1)`. For `n = 7`, `m = 3` and `3 · 4 = 12`. It is a good check for your recursion.
- Moving by 2 halves the depth compared with moving by 1.

### Common mistakes

- Adding `n` when it is odd.
- Stepping by `n − 1` and adding every number, which adds the odd ones too.
- Base case `n == 2` only: `evenSum(1)` goes to 0, then `−2, −4, ...`, and never stops.

### Edge cases our tests check

`n = 1` (answer 0), `n = 2` and `n = 3` (answer 2), all-odd and all-even lists, the largest `n = 5000` and `n = 4999`, and 1000 lanes at once.

### Interview follow-ups

- "Sum the odd numbers instead." Swap which case adds `n`.
- "Sum the multiples of 3 up to `n`." Step to the multiple below: `n − n % 3`, then `n − 3`.

**Reflection links a new idea to an old one: the `if x % 2 == 0` inside a loop became a case inside the recursion, and the loop's step became the smaller call.**
