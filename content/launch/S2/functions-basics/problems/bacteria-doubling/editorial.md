## Problem

**A dish of bacteria starts with `s` cells and doubles every hour. For each dish, print the number of cells after `h` hours, which is `s * power(2, h)`, using your own function `power(base, exp)` built with a loop.**

```text
Input      Output
3          40
5 3        7
7 0        16
1 4
```

Dish 1: 5 cells become 10, then 20, then 40 after 3 hours. Dish 2: after 0 hours nothing has changed, so 7 stays 7. Dish 3: one cell becomes 2, 4, 8 and then 16.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter most: "can `h` be 0?" and "how big can the answer get?". The first decides the start of the loop, the second decides the data type.

Let's break the statement into its **key parts**:

- We get `t` **dishes**, one per line, each with `s` and `h`.
- The count **doubles** every hour, so after `h` hours it is `s` times 2 multiplied by itself `h` times.
- We print **one number per dish**: the count after `h` hours.
- The problem asks for **one function**, `power(base, exp)`, written with a **loop**, and no library `pow`. This is the real lesson: build a small tool and then use it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long power(long long base, int exp) {
    // return base multiplied by itself exp times
}
```

We don't know the body yet. But we know what goes in (a base and a count), what comes out (one big number), and that `main` will call it as `power(2, h)`.

### Questions about the input

- Can `s` be 0? **No**. Every dish starts with at least 1 cell.
- Can `h` be 0? **Yes**. Then the answer is `s` itself, so `power(2, 0)` must be 1.
- How big can `h` be? **Up to 59**, because `s` is at least 1 and 2^60 is already more than 10^18.
- How big can `s` be? **Up to 10^18**, when `h` is 0.

### Questions about the output

- How big can the answer be? **Up to 10^18.** A 32-bit `int` stops near 2·10^9, so we need `long long` in C and C++ and `long` in Java. Both hold up to about 9.2·10^18, so `s * power(2, h)` never overflows.
- Can we use a `double`? **No**. A `double` keeps only about 15 or 16 digits, and our answers have up to 19.
- What about JavaScript? A `Number` is a `double` too, exact only up to 2^53, so we use `BigInt`.

> **Note:** "It fits in 64 bits" and "it fits in a double" are different promises. A `double` can store 10^18 roughly, but not 999999999999999999 exactly.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 3    ->  5 * 2 * 2 * 2 = 40
```

**Why this example?** It is the simple case: small numbers, three doublings, and we can check each hour in our head.

```text
7 0    ->  7
```

**Why this example?** Zero hours. It checks that `power(2, 0)` is 1 and that our loop is allowed to run zero times.

```text
1 31   ->  2147483648
```

**Why this example?** This is 2^31, one more than the biggest 32-bit `int`. Code that keeps the power in an `int` breaks exactly here.

We will use `power(2, 3)` from the first example for our hand run. It is short, and it shows how many times the loop must run.

Some observations:

- **Multiplying by 2 every hour for `h` hours is the same as multiplying by 2^h once.** So the answer is `s * power(2, h)`.
- To build `base^exp` we start from **1**, not from `base`. 1 is the number that does not change a product.
- The loop must run **exactly `exp` times**: not one less, not one more.
- `exp` is at most 59, so the loop is tiny.

### Brute force

The most direct idea is to follow the dish hour by hour inside `main`:

```python
cells = s
for hour in range(h):
    cells = cells * 2
```

This is correct, and it is fast here. But the idea "multiply something by itself many times" is now stuck inside this one problem. The next time you need 3^5 or 10^9, you write the loop again.

### Optimal

Let's pull that idea out into a tool. **Key insight: `power(base, exp)` multiplies `base` into a result that starts at 1, `exp` times; then the answer is just `s * power(2, h)`.**

```python
def power(base, exp):
    result = 1
    for _ in range(exp):
        result *= base
    return result
```

Let's run `power(2, 3)` by hand, starting from the first round:

- Before the loop, `result = 1`.
- Round 1: `result = 1 * 2 = 2`.
- Round 2: `result = 2 * 2 = 4`.
- Round 3: `result = 4 * 2 = 8`. The loop has run 3 times, so it stops.
- `power` returns 8, and `main` prints `5 * 8 = 40`.

And `power(2, 0)`: the loop runs zero times, `result` stays 1, and the answer is `7 * 1 = 7`. Starting at 1 gave us the zero case for free.

> **Note:** Count the rounds of a loop on a tiny case before you trust it. For `power(2, 3)` you should see exactly three multiplications.

A wrong turn worth seeing: write the loop as `for i in range(1, exp)`, because "powers start from 1". It runs only `exp - 1` times, so `power(2, 3)` gives 4 and the dish shows 20 instead of 40. The mirror mistake, `i <= exp` in C++, runs `exp + 1` times and doubles every answer, even for `h = 0`. **Lesson: a loop from 0 with `< exp` runs exactly `exp` times. Check the count on a tiny case.**

A second wrong turn: skip the loop and use `pow(2, h)` from the library. It returns a `double`. For `s = 999999999999999999` and `h = 0`, the product is rounded to 10^18, and the printed count is wrong by 1. **Lesson: for exact whole-number answers above about 10^15, stay with whole-number types.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `result` start at **1**? Yes.
- Does the loop run **exactly `exp` times**? Yes: from 0 while `i < exp`.
- Are `result` and the return type `long long` / `long` (or `BigInt` in JavaScript)? Yes.
- Is there any `pow` or `double` in the code? No.

[[code-tabs]]

Notice how short this part is. The real work was in counting the loop and choosing the type.

## Testing / Reflection

Let's watch the code on the first sample: each multiplication inside `power`, and each count that is printed.

[[visual:bacteria-dry-run]]

### What is the time complexity?

`power(2, h)` does `h` multiplications, and `h` is at most 59, so each dish is `O(h)`. The time complexity is `O(t · h)` overall, which is at most about 1.2·10^6 steps.

### What is the space complexity?

`O(1)` extra: `power` keeps only `result` and the loop counter. The output text is `O(t)` lines.

### Interesting observations

- Starting from 1 is not a trick only for powers. A sum starts from 0 and a product starts from 1 for the same reason: they change nothing.
- `power` does not know about bacteria. The same function gives 3^4 for a message that each person forwards to 3 friends, or 10^9 for a big limit.
- The answer always fits, because the problem promises `s * 2^h ≤ 10^18`. Without that promise, we would need to check for overflow.

### Common mistakes

- `range(1, exp)` or `i <= exp`: the loop runs one time too few or too many.
- Keeping the power in an `int`: wrong for every `h` from 31 up.
- Using `pow` or a `double`: big counts lose their last digits.
- In JavaScript, using `Number`: above 2^53 the last digits are lost.

### Edge cases our tests check

`h = 0`, `h = 59`, the first powers above the `int` limit (2^31 and 2^32), answers exactly equal to 10^18, big odd values of `s` that a `double` cannot hold, and 20,000 dishes with the largest allowed counts.

### Interview follow-ups

- "What if `h` can be 10^9?" Then the loop is too slow. Square the base and halve the exponent each step, which needs only about 30 rounds.
- "What if the answer can pass 10^18?" Print it modulo a number, or check before each multiplication that `result` is not too big.

**Reflection links a new idea to an old one: the loop that adds from 0 in S1 and the loop that multiplies from 1 here are the same pattern, and now it has a name you can call.**
