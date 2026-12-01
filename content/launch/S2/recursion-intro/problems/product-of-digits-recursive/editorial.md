## Problem

**For each ticket number `n`, print the product of its digits, using a recursive function `digitProduct(n)`.**

```text
Input    Output
3        24
2341     7
7        0
105
```

`2 · 3 · 4 · 1 = 24`. A one-digit ticket like 7 gets its own digit. 105 has a 0 among its digits, so its product is 0.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What is the product for a one-digit number?" and "how big can the product get?" decide the base case and the type.

Let's break the statement into its **key parts**:

- We get `t` **numbers**, one per line.
- For each, we print **one number**: all its digits multiplied together.
- A **0 digit** makes the product 0. A **one-digit** number is its own product.
- We must use **recursion**: split off the last digit, and let a smaller call handle the rest.

Before any logic, let's write the shape of the code:

```cpp
long long digitProduct(long long n) {
    // base case: a one-digit number
    // recursive case: last digit times the product of the rest
}
```

This is the digit-sum idea from the lesson with `·` instead of `+`. But the base case needs fresh thought, because multiplying is not adding.

### Questions about the input

- Can `n` be 0? **No**, `n ≥ 1`.
- How big can `n` be? **10^18**, so it needs 64 bits.
- How deep is the recursion? One call per digit, **at most 19**.

### Questions about the output

- How big can the product be? The biggest is eighteen nines: **`9^18 = 150094635296999121`**. That is far above `2^31 - 1`, so the product needs `long long` / `long` / `BigInt` too.
- Can the answer be 0? **Yes**, whenever a digit is 0.

> **Note:** A sum of 18 digits is at most 162, but a product of 18 digits can be above 10^17. Always check how fast your answer grows when you switch from `+` to `·`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7     ->  7
```

**Why this example?** It is the base case. The product of one digit is that digit, not 1 and not 0.

```text
2341  ->  24
```

**Why this example?** Its first digit is 2, not 1. If a solution drops the first digit, it prints 12, so we see the mistake.

```text
105   ->  0
```

**Why this example?** It has a 0 in the middle. Any product with a 0 digit is 0.

We will use 2341 for our hand run.

Some observations:

- `n % 10` is the last digit, and `n / 10` is the number without it.
- The product of all digits = (last digit) · (product of the other digits).
- When `n` is a single digit, there are no "other digits", and the answer is `n` itself.

### Brute force

The quickest way is to walk over the characters of the number:

```python
p = 1
for ch in str(n):
    p *= int(ch)
```

This is correct. But it works on text and hides the digit moves. We want the recursive form, which uses `% 10` and `/ 10` like the earlier problems.

### Optimal

Let's use the **leap of faith**. Suppose `digitProduct(n / 10)` already returns the product of all digits except the last. Then we multiply by the last digit:

```python
def digit_product(n):
    if n < 10:
        return n
    rest = digit_product(n // 10)
    return (n % 10) * rest
```

The **base case** is `n < 10`, and it returns `n`: one digit, one factor. The **recursive case** trusts the call on `n / 10`, which has one digit less, and multiplies by `n % 10`.

Let's run it by hand on 2341, starting from the first call:

```text
digitProduct(2341) waits for digitProduct(234)    returns 1 · 24 = 24
  digitProduct(234) waits for digitProduct(23)    returns 4 · 6 = 24
    digitProduct(23) waits for digitProduct(2)    returns 3 · 2 = 6
      digitProduct(2): one digit, base case       returns 2
```

- `digitProduct(2)` is the base case and returns 2.
- `digitProduct(23)` gets `rest = 2` and returns `3 · 2 = 6`.
- `digitProduct(234)` gets `rest = 6` and returns `4 · 6 = 24`.
- `digitProduct(2341)` gets `rest = 24` and returns `1 · 24 = 24`. We print 24.

> **Note:** The multiplications happen on the way back up, from the first digit of `n` to the last. Each frame keeps its own `n`, so it still knows its own last digit when the call below returns.

A wrong turn worth seeing: copying the digit sum's base case, `if n == 0: return 0`. For a sum that is right, because adding 0 changes nothing. For a product, the last call always returns 0, and **every** answer becomes 0. Another wrong turn is `if n < 10: return 1`, "the empty product is 1", which forgets that a one-digit `n` is a real digit: 2341 gives 12. **Lesson: the base case must return the answer for the smallest real input, here the digit itself.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return `n`? Yes.
- Does each call make `n` shorter by one digit? Yes, `n / 10`.
- Is the product 64-bit? Yes, `long long` / `long`, and `BigInt` in JavaScript.
- Does a 0 digit give 0? Yes, `0 · rest = 0`.

[[code-tabs]]

Notice how short this part is. The real work was in the base case and the type.

## Testing / Reflection

Let's watch the code on the first sample: 2341 down to 2 and back up, then 7, then 105.

[[visual:product-of-digits-recursive-dry-run]]

### What is the time complexity?

One call per digit, so `O(d)` for `d` digits, at most 19. For all numbers the time complexity is `O(t · d)`.

### What is the space complexity?

At most 19 frames on the stack, so `O(d)`.

### Interesting observations

- The same shape gives the digit sum, the digit count and the digit product. Only the base case and the combining step change: `+ n % 10`, `+ 1`, `· n % 10`.
- For a product, the "do nothing" value is 1, but the base case here is a one-digit number, so it returns `n`, not 1.
- Once one digit is 0, the answer is 0. A faster version could stop early, but the plain recursion is already only 19 calls.

### Common mistakes

- Base case `n == 0` returning 0: every answer is 0.
- Base case `n < 10` returning 1: the first digit is lost.
- An `int` product: it wraps for numbers with ten or more big digits.
- Reading `n` into a 32-bit `int`.

### Edge cases our tests check

Numbers made only of ones, zeros inside and at the end, first digit 1 and not 1, ten-digit numbers whose product is above `2^31`, eighteen nines (the biggest answer), and 10^18.

### Interview follow-ups

- "Keep multiplying the digits until one digit is left. How many rounds?" Call `digitProduct` again on its own answer, and count.
- "Return the sum and the product together." Return both from each call, or use two functions.

**Reflection links a new idea to an old one: digit sum and digit product are the same recursion, and the only careful choice is what the base case returns.**
