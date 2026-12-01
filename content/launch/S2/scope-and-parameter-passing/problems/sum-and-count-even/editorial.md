## Problem

**Given `n` numbers, some of them negative, print their sum and how many of them are even. One function must give back both answers.**

```text
Input              Output
6                  15 3
14 -3 0 7 -8 5
```

The sum is `14 - 3 + 0 + 7 - 8 + 5 = 15`. The even numbers are `14`, `0` and `-8`, so the count is `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question ("can a value be negative?") decides whether your even test is right or wrong.

Let's break the statement into its **key parts**:

- We get **one list** of `n` numbers.
- We print **two answers on one line**: first the sum, then the even count.
- Both answers come from **one function**. This is the real lesson of the problem: a function has only one `return`, so how does it hand back two numbers?

Before any logic, let's write the shape of the code:

```cpp
void stats(const vector<long long>& a, long long& total, int& evens) {
    // write the sum into total and the even count into evens
}
```

Read this signature slowly, because every symbol has a job:

- `const vector<long long>& a`: the list is **not copied** (the `&`), and the function **cannot change it** (the `const`).
- `long long& total` and `int& evens`: these are **other names for the caller's variables**. When the function writes `total = 15`, the variable in `main` becomes `15`.
- The return type is `void`. Nothing comes back through `return`; the answers travel through the references.

In Java there is no `long&`. The Java way is to return a small array: `return new long[] {total, evens};`, and `main` reads `r[0]` and `r[1]`. In Python a function can return a pair: `return total, evens`.

### Questions about the numbers

- Can a number be negative? **Yes**. A refund is negative.
- Can a number be zero? **Yes**. A free try is `0`.
- How big can the sum be? **Up to 5·10^4 × 10^9 = 5·10^13.** That is far above 2^31 − 1, so `total` needs `long long` (C++) or `long` (Java).
- Is the list ever empty? **No**, `n ≥ 1`.

### Questions about the output

- Is `0` even? **Yes**. `0 % 2 == 0`.
- Is `-8` even? **Yes**. `-8 % 2 == 0` in every language.
- Is `-3` odd? **Yes**, but careful: in C++ and Java `-3 % 2` is `-1`, not `1`.

> **Note:** That last answer is the trap of this problem. Test "even" with `x % 2 == 0`. Never test "odd" with `x % 2 == 1` and then subtract, because negative odd numbers give `-1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 2 3 4    ->  10 2
```

**Why this example?** It is the simplest case: small positive numbers, even and odd taking turns. We can check it in our head.

```text
-1 -3 -5   ->  -9 0
```

**Why this example?** Every number is negative and odd. The even count must be `0`. A solution that checks `x % 2 == 1` thinks none of them is odd and says `3`.

```text
14 -3 0 7 -8 5   ->  15 3
```

**Why this example?** It has a positive even, a negative odd, a zero and a negative even. It covers almost every trap in six numbers, so we use it for the hand run.

Some observations:

- Each number adds to the sum, whatever it is. We must **see every number once**.
- The even test and the sum do not depend on each other. Both can happen in the **same loop**.
- The answer has two parts, so the function needs a way to hand back two values.

### Brute force

The most direct idea: one pass for the sum, a second pass for the even count.

```python
total = sum(a)
evens = len([x for x in a if x % 2 == 0])
```

This is correct. It walks the list twice and builds an extra list of even values that we only count. With `5·10^4` numbers it is still fast, but we can do both jobs in one walk.

### Optimal

One loop, two running answers. Start both at `0` **inside the function**, then for each `x`: add `x` to `total`, and if `x % 2 == 0`, add `1` to `evens`.

```python
def stats(a):
    total = 0
    evens = 0
    for x in a:
        total += x
        if x % 2 == 0:
            evens += 1
    return total, evens
```

Let's run it by hand on `14 -3 0 7 -8 5`, starting from index 0:

- index 0, `x = 14`: `total = 14`. `14 % 2 = 0`, so `evens = 1`.
- index 1, `x = -3`: `total = 11`. `-3` is odd, `evens` stays `1`.
- index 2, `x = 0`: `total = 11`. `0 % 2 = 0`, so `evens = 2`.
- index 3, `x = 7`: `total = 18`. Odd.
- index 4, `x = -8`: `total = 10`. `-8 % 2 = 0`, so `evens = 3`.
- index 5, `x = 5`: `total = 15`. Odd.

The function gives back `15` and `3`, and `main` prints `15 3`.

A wrong turn worth seeing: in C++ a first try often looks like `void stats(const vector<long long>& a, long long total, int evens)`. It compiles, and inside the function `total` really becomes `15`. But `total` there is a **copy**. When the call ends the copy is thrown away, and `main` prints the `0 0` it started with. **Lesson: if a function must change the caller's variable, the parameter needs `&`. Without it, the function only changes its own box.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do both answers start at `0` inside the function? Yes.
- Do the reference parameters have `&` in C++? Yes, on `total` and `evens`.
- Is `total` 64-bit? Yes: `long long` in C++, `long` in Java.
- Is the even test `x % 2 == 0`? Yes, so negatives work in every language.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every addition, and every time `evens` goes up.

[[visual:sum-even-dry-run]]

### What is the time complexity?

One loop over `n` numbers with `O(1)` work each, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: two variables, whatever the size of the list. The list itself is passed by reference, so it is not copied.

### Interesting observations

- Two answers, three styles: C++ writes into **reference parameters**, Java **returns a small array**, Python **returns a pair**. The idea is the same in all three.
- `const vector<long long>&` gives two promises at once: no copy (fast) and no change (safe).
- `x % 2 == 0` is the one even test that is correct for negatives in every language.

### Common mistakes

- Forgetting `&` on `total` or `evens`. The program prints the starting values.
- Counting odd values with `x % 2 == 1` and returning `n - odd`. Negative odd values slip through.
- Thinking `0` is not even.
- Keeping `total` in an `int`. Three values of `10^9` already overflow it.

### Edge cases our tests check

A single `0`, a single negative odd value, all negative odd values, all zeros, refunds that cancel the money in, sums above 2^31 − 1 and below −2^31, and long inputs of `5·10^4` numbers.

### Interview follow-ups

- "Return the sum, the even count and the odd count." Add one more `int&` (or one more array slot). Odd count is also `n - evens`, which is safe once `evens` is right.
- "Can you avoid reference parameters?" Yes: return a small struct with named fields. That comes in the next chapter.

**Reflection links a new idea to an old one: a reference parameter is just a second name for a box the caller already owns.**
