## Problem

**For each pair `a b`, print `a × b` using only addition, with a recursive function `multiply(a, b) = a + multiply(a, b − 1)`.**

```text
Input    Output
2        21
7 3      0
5 0
```

`7 × 3 = 7 + 7 + 7 = 21`. `5 × 0 = 0`: no thali, no money.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a recursion, always ask "what is the smallest input?", because the base case must handle it.

Let's break the statement into its **key parts**:

- We get `t` **days**; each day is a pair `a b`.
- We print **`a × b`**, one line per day.
- We may **only add**. No `*` for the product.
- `multiply` must be **recursive**, and `b` is the number that gets smaller.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long multiply(long long a, int b) {
    // base case: the smallest b
    // recursive case: a plus a smaller product
}
```

We don't know every line yet. But we know it takes two numbers, returns one, and calls itself with a smaller `b`.

### Questions about the input

- Can `b` be 0? **Yes**. A day with no sales is allowed.
- Can `a` be 0? **Yes**. A free thali on a festival gives 0 for any `b`.
- How big is `a`? **Up to 10^9.**
- How big is `b`? **Up to 5000**, so the recursion is at most 5001 frames deep.

### Questions about the output

- How big can `a × b` be? **Up to `5 · 10^12`**. That does **not** fit in a 32-bit `int` (about `2.1 · 10^9`), so we need `long long` / `long`.
- Can the answer be 0? **Yes**, when `a = 0` or `b = 0`.

> **Note:** Two small questions here, "can `b` be 0?" and "how big is the answer?", each decide one line of the code: the base case and the data type.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7 3   ->  7 + 7 + 7 = 21
```

**Why this example?** It is small and ordinary. It shows the idea: `b` copies of `a`, added.

```text
5 0   ->  0
```

**Why this example?** It is the smallest `b`. It decides the base case.

```text
1000000000 5000   ->  5000000000000
```

**Why this example?** It is the biggest answer. It checks the data type and the deepest recursion.

We will use `7 3` for the hand run: deep enough to see the stack, short enough to follow.

Some observations:

- `7 × 3 = 7 + (7 × 2)`. A product with `b` is `a` plus the product with `b − 1`. That is the smaller copy.
- Every call takes 1 away from `b`, so `b` must reach 0.
- `a` never changes; only `b` shrinks.

### Brute force

The most direct idea is a loop that adds `a`, `b` times:

```python
total = 0
for _ in range(b):
    total += a
```

It is correct. The recursion we want does exactly the same additions; the difference is who keeps count. In the loop it is the loop variable; in the recursion it is the stack of waiting frames.

### Optimal

Let's use the **leap of faith**. Suppose `multiply(a, b − 1)` already returns the money for `b − 1` thalis. One more thali adds `a`. So:

- **Base case:** `b == 0`. Return `0`.
- **Recursive case:** return `a + multiply(a, b − 1)`.

```python
def multiply(a, b):
    if b == 0:
        return 0
    return a + multiply(a, b - 1)
```

Let's run it by hand on `7 3` and draw the call stack:

```text
multiply(7, 3)  waits
  multiply(7, 2)  waits
    multiply(7, 1)  waits
      multiply(7, 0)  base case, returns 0
    multiply(7, 1)  returns 7 + 0 = 7
  multiply(7, 2)  returns 7 + 7 = 14
multiply(7, 3)  returns 7 + 14 = 21
```

The additions happen **on the way back up**. Each frame gets the answer for one thali fewer and adds one more `a`.

> **Note:** The deepest frame is `multiply(7, 0)`. It is the only frame that answers without asking anyone. Every other frame waits for it.

A wrong turn worth seeing: many people write the base case as "one thali brings `a` rupees".

```python
def multiply(a, b):
    if b == 1:
        return a
    return a + multiply(a, b - 1)
```

For `7 3` it gives 21, so it looks right. But for `5 0` the call goes to `b = −1, −2, −3, ...` and never meets `b == 1`. The stack fills up and the program crashes (in C++ the optimiser may even turn it into a loop that prints a huge wrong number). **Lesson: the base case must be the smallest input the problem allows, here `b = 0`, not the smallest one you thought of.**

The second trap is the type. If the total is an `int`, `10^9 × 3` already wraps around past `2147483647` and prints a wrong, even negative, number.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case **`b == 0`**? Yes, so `b = 0` in the input works.
- Does every call make `b` smaller? Yes, `b − 1`.
- Is the return type **64-bit**? Yes, `long long` / `long`. In JavaScript a `Number` is exact up to `2^53`, which is far above `5 · 10^12`.
- Do we avoid `*`? Yes, only `+`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the calls go down to `b = 0`, then each frame adds `a` on the way back.

[[visual:multiply-dry-run]]

### What is the time complexity?

`b + 1` calls, each one addition: `O(b)` per day. The time complexity is `O(t · b)` overall, at most about 2.5 million calls for 500 days of 5000 thalis.

### What is the space complexity?

`b + 1` frames on the stack at the deepest point, so `O(b)`.

### Interesting observations

- The recursion and the loop do the same additions. Recursion is not faster here; it is a new way to say "repeat".
- The answer does not depend on the order: `a + (a + (a + 0))` is the same as `((0 + a) + a) + a`.
- If `b` could be `10^9`, this recursion would need `10^9` frames: far too deep. A smarter way halves `b` each time; you will meet that idea as fast power in the next chapter.

### Common mistakes

- Base case `b == 1`: never stops when `b = 0`.
- `int` for the total: wrong answers once the product passes `2147483647`.
- Making `a` smaller instead of `b`: `a` can be `10^9`, far too deep.

### Edge cases our tests check

`b = 0`, `a = 0`, `b = 1`, `a = 1`, products just above `2^31`, the largest product `5 · 10^12`, and 500 days at once.

### Interview follow-ups

- "Can you make it work for negative `b`?" Return `−multiply(a, −b)` when `b < 0`.
- "Can you make it faster?" Use `a × b = 2 · (a × (b / 2))` for even `b`, and one more `a` for odd `b`. The depth drops from `b` to about `log b`.

**Reflection links a new idea to an old one: multiplication is repeated addition, and the base case `b = 0` is the rule `a × 0 = 0` you learnt in school.**
