## Problem

**For each question `n`, print `1 + 2 + ... + n`, using a recursive function `sumTo(n)` and no loop.**

```text
Input    Output
2        10
4        3
2
```

After 4 days Riya has `1 + 2 + 3 + 4 = 10` rupees. After 2 days she has `1 + 2 = 3` rupees.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "How big can the answer get?" decides the data type, and "how big can `n` get?" decides whether recursion is safe.

Let's break the statement into its **key parts**:

- We get `t` **questions**, one `n` per line.
- For each one we print **one number**: the sum of all whole numbers from 1 to `n`.
- We must write `sumTo(n)` **recursively**: it returns a value, and it calls itself.

Before any logic, let's write the shape of the code:

```cpp
int sumTo(int n) {
    // base case: n == 0
    // recursive case: use sumTo(n - 1)
}
```

This time the function **returns** a number, so the answer travels back up the stack through the return values.

### Questions about the input

- Can `n` be 0? **No**, `n ≥ 1`. But our base case will still be 0, because `sumTo(1)` calls `sumTo(0)`.
- How big can `n` be? **5000**, so the depth is at most 5001 frames.
- How many questions? **Up to 1000.** That is at most about 5 million calls in total, which is fast.

### Questions about the output

- How big can the answer be? **12502500**, for `n = 5000`. A 32-bit `int` holds up to 2147483647, so **64-bit is not needed** here.
- One answer per line, in the order of the questions.

> **Note:** Checking the biggest answer is a habit worth keeping. Here it tells us `int` is safe; in the factorial problem the same check tells us we need `long long` and a modulus.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1   ->  1
```

**Why this example?** It is the smallest question. `sumTo(1)` = `sumTo(0) + 1`, so it checks that the base case returns 0, not 1.

```text
4   ->  10
```

**Why this example?** It is small enough to follow every frame by hand, and big enough that a wrong "add `n - 1`" gives a visibly wrong answer (6).

```text
5000 ->  12502500
```

**Why this example?** It is the biggest answer and the deepest recursion. It tells us the type and the depth are both safe.

We will use `n = 4` for our hand run.

Some observations:

- `1 + 2 + ... + n` = `(1 + 2 + ... + (n - 1)) + n`. The sum for `n` **contains** the sum for `n - 1`.
- The sum of no numbers is 0. That is the natural answer for `n = 0`.
- Each call makes `n` smaller by 1, so we always reach 0.

### Brute force

The direct way is a loop that keeps a running total:

```python
total = 0
for i in range(1, n + 1):
    total += i
```

This is correct, and in real code it is better, because it needs no stack. But the problem asks for recursion, so let's turn the observation into a function.

### Optimal

Let's use the **leap of faith**. Suppose `sumTo(n - 1)` already returns `1 + ... + (n - 1)`. Then `sumTo(n)` only has to add `n`:

```python
def sum_to(n):
    if n == 0:
        return 0
    rest = sum_to(n - 1)
    return rest + n
```

The **base case** is `n == 0`, which returns 0 directly. The **recursive case** asks the same function about `n - 1`, waits for the answer `rest`, and returns `rest + n`.

Let's run it by hand on `n = 4`, starting from the first call. Going down, every frame waits; coming back, every frame does one addition:

```text
sumTo(4) waits for sumTo(3)          returns 6 + 4 = 10
  sumTo(3) waits for sumTo(2)        returns 3 + 3 = 6
    sumTo(2) waits for sumTo(1)      returns 1 + 2 = 3
      sumTo(1) waits for sumTo(0)    returns 0 + 1 = 1
        sumTo(0): base case          returns 0
```

- `sumTo(0)` returns 0.
- `sumTo(1)` gets `rest = 0` and returns 1.
- `sumTo(2)` gets `rest = 1` and returns 3.
- `sumTo(3)` gets `rest = 3` and returns 6.
- `sumTo(4)` gets `rest = 6` and returns 10. We print 10.

> **Note:** No addition happens on the way down. Every `+ n` waits in its frame until the call below it returns. The answer is built on the way back up.

A wrong turn worth seeing: "the smallest sum is 1", so someone writes `if n == 0: return 1`. Then `sumTo(1)` = 1 + 1 = 2, and every answer is one too big. **Lesson: the base case must return the true answer for the smallest input. For a sum of nothing, that is 0.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return 0? Yes.
- Does the recursive case add `n`, not `n - 1`? Yes.
- Does every path return a value? Yes: the base case and the last line.
- Is `int` enough? Yes, the biggest answer is 12502500.

[[code-tabs]]

Notice how short this part is. The real work was in finding the smaller copy of the problem.

## Testing / Reflection

Let's watch the code on the first sample: the frames of `sumTo(4)` returning one by one, then `sumTo(2)`.

[[visual:sum-to-dry-run]]

### What is the time complexity?

One question makes `n + 1` calls with `O(1)` work each, so it is `O(n)`. For all questions the time complexity is `O(t · n)`, at most about 5 million calls.

### What is the space complexity?

The stack holds up to `n + 1` frames, so `O(n)`. A loop would need `O(1)`.

### Interesting observations

- The answer is also `n · (n + 1) / 2`: for 4 that is `4 · 5 / 2 = 10`. A formula answers in `O(1)`, but the recursion teaches how return values travel back up.
- The recursive code reads like the math: "the sum to `n` is the sum to `n - 1`, plus `n`".
- The same shape works for any "build from the smaller answer" problem, like the factorial.

### Common mistakes

- Base case returning 1 for `n == 0`: every answer is one too big.
- Adding `n - 1` instead of `n`: every answer is `n` too small.
- Forgetting the base case: the calls go to -1, -2, ... until the stack overflows.
- Forgetting to `return` the result in C++ or Java.

### Edge cases our tests check

`n = 1`, the same `n` asked many times, small values out of order, `n = 5000` (the biggest answer and the deepest stack), and 1000 questions in one test.

### Interview follow-ups

- "Can you do it in `O(1)`?" Use `n · (n + 1) / 2`.
- "Sum only the even numbers up to `n`." Change the step: `sumEven(n) = sumEven(n - 2) + n` for even `n`, with a careful base case.

**Reflection links a new idea to an old one: a running total in a loop and `sumTo(n - 1) + n` add the same numbers, but the recursion keeps each `+ n` waiting in its own frame.**
