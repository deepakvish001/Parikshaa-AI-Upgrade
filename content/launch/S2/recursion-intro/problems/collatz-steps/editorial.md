## Problem

**For each `n`, count the steps of the rule "even: `n / 2`, odd: `3n + 1`" until `n` becomes 1. Write it as a recursive function `stepsToOne(n)`.**

```text
Input    Output
3        2
4        0
1        5
5
```

`4 → 2 → 1` is 2 steps. `1` is already there: 0 steps. `5 → 16 → 8 → 4 → 2 → 1` is 5 steps.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter most: "what do we count?" and "how big do the numbers get?"

Let's break the statement into its **key parts**:

- We get `t` numbers; each one starts its own path.
- One **step** changes the number by the rule.
- We count **steps**, the arrows `→`, not the numbers on the path.
- The answer for `n = 1` is **0**.
- `stepsToOne` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int stepsToOne(long long n) {
    // base case: n == 1, no steps left
    // recursive case: one step, then the steps from the next number
}
```

We don't know every line yet. But we know it takes one number, returns a count, and calls itself on the next number of the path.

### Questions about the input

- Can `n` be 1? **Yes**, and the answer is 0.
- How big is `n`? **Up to 10^6.**
- How many numbers? **Up to 5000.**

### Questions about the path

- Does the path always reach 1? **Yes** for every `n` here. (For all numbers, nobody knows; it is a famous open question.)
- How long can a path be? **At most 524 steps** for `n ≤ 10^6` (`n = 837799`). So the recursion is at most 525 frames deep.
- How big do the numbers get? **Up to about `5.7 · 10^10`** (the path of `n = 704511`). That is far above the `int` limit `2147483647`.

> **Note:** "The input is at most 10^6, so `int` is fine" is the trap of this problem. The input fits; the numbers **on the way** do not. Always ask about the biggest value your code computes, not only the biggest value it reads.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1   ->  0
```

**Why this example?** It is the base case itself. It tells us that `stepsToOne(1)` returns 0.

```text
4   ->  4 → 2 → 1   ->  2
```

**Why this example?** Only even numbers: the path just halves. It shows "one step plus the rest": 1 + `stepsToOne(2)` = 1 + 1 + `stepsToOne(1)` = 2.

```text
5   ->  5 → 16 → 8 → 4 → 2 → 1   ->  5
```

**Why this example?** It has an odd step that goes **up** before the path comes down. The input is not always getting smaller in value.

We will use the first sample for the hand run: it has a pure halving path, the base case, and an odd step.

Some observations:

- The rule gives exactly one next number. So "steps from `n`" = 1 + "steps from the next number".
- The next number can be **bigger** (`5 → 16`). What gets smaller is the **number of steps left**, which is why the recursion ends.
- Every path here ends at 1, and 1 is our base case.

### Brute force

The most direct idea is a `while` loop that applies the rule and counts:

```python
count = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    count += 1
```

It is correct. Its condition `n != 1` is exactly the base case we need.

### Optimal

Let's use the **leap of faith**. Suppose `stepsToOne(next)` already returns the steps from the next number. Then from `n` it is one more step.

- **Base case:** `n == 1`. Return `0`.
- **Recursive case:** `next = n / 2` if even, `3n + 1` if odd. Return `1 + stepsToOne(next)`.

```python
def steps_to_one(n):
    if n == 1:
        return 0
    nxt = n // 2 if n % 2 == 0 else 3 * n + 1
    return 1 + steps_to_one(nxt)
```

Let's run it by hand on `5` and draw the call stack:

```text
steps(5)  waits for steps(16)
  steps(16)  waits for steps(8)
    steps(8)  waits for steps(4)
      steps(4)  waits for steps(2)
        steps(2)  waits for steps(1)
          steps(1)  base case, returns 0
        steps(2)  returns 1 + 0 = 1
      steps(4)  returns 1 + 1 = 2
    steps(8)  returns 1 + 2 = 3
  steps(16)  returns 1 + 3 = 4
steps(5)  returns 1 + 4 = 5
```

Six frames, five steps. Each frame adds 1 for **its own arrow** on the way back up.

> **Note:** Count the frames and count the arrows: a path with 5 arrows has 6 numbers, so 6 frames. If the base case returned 1, we would count frames (numbers), and every answer would be one too big.

A wrong turn worth seeing: "every path goes through 2, so make 2 the base case and return 1".

```python
def steps_to_one(n):
    if n == 2:
        return 1
    nxt = n // 2 if n % 2 == 0 else 3 * n + 1
    return 1 + steps_to_one(nxt)
```

For every `n ≥ 2` it is right. For the input `n = 1` it goes `1 → 4 → 2` and answers 3 instead of 0. **Lesson: the base case must cover the smallest input the problem allows, not only the last step of a typical path.**

The second trap is the type. With `int n`, `3n + 1` for some starts passes `2147483647` and wraps around to a negative number. The negative path never meets 1, so the calls never stop and the program crashes with a stack overflow.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return **0**, not 1? Yes: we count arrows.
- Is the base case `n == 1`, so the input 1 works? Yes.
- Is `n` a **64-bit** number? Yes, `long long` / `long`. JavaScript numbers are exact up to `2^53`, which is enough.
- Is the depth safe? At most 525 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame adds one step on the way back, and the base case starts the count at 0.

[[visual:collatz-dry-run]]

### What is the time complexity?

One call per step, so `O(S)` per number, where `S ≤ 524` is the length of its path. The time complexity is `O(t · S)`, at most about 2.6 million calls.

### What is the space complexity?

`S + 1` frames at the deepest point, so `O(S)`, at most 525 frames.

### Interesting observations

- This is a recursion where the **input value can grow**. It still ends, because each call is one step closer to the end of the path.
- The answer is never computed for big values directly; the stack just follows the path.
- Paths of neighbours can be very different: `27` takes 111 steps, `28` takes 18.

### Common mistakes

- Returning 1 in the base case: counting numbers, not steps.
- `int` for `n`: wrap-around past `2147483647`, then an endless path.
- Base case at 2: the input 1 gives 3.
- Using `n / 2` in floating point: `5 / 2 = 2.5` breaks the path. Use integer division.

### Edge cases our tests check

`n = 1`, powers of two (pure halving), the longest path `837799` with 524 steps, starts whose path passes `2147483647`, and 5000 numbers at once.

### Interview follow-ups

- "Which `n ≤ 10^6` has the longest path?" Run the function for every `n`; it is 837799. Storing answers already found would make it much faster; you will learn that idea later.
- "Print the path, not only its length." Print `n` before the recursive call.

**Reflection links a new idea to an old one: the `while n != 1` loop and the base case `n == 1` are the same stopping rule; the count that the loop keeps in a variable, the recursion keeps in its return values.**
