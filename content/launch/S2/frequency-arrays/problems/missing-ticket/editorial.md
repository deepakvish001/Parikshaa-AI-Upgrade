## Problem

**Tickets `1` to `n` were sold, and `n − 1` different stubs came back. Print the one ticket number that is missing. Write `findMissing(n, tickets)`.**

```text
Input          Output
7              4
5 2 7 1 6 3
```

The numbers `1` to `7` add up to `28`, the stubs add up to `24`, and `28 - 24 = 4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, say the promise out loud: "exactly one is missing, and none is repeated". The fastest method here works **only** because of that promise.

Let's break the statement into its **key parts**:

- We know the **full set** that should be there: `1, 2, ..., n`.
- We get **`n − 1` numbers**, all **different**, in **any order**.
- **Exactly one** number of the full set is missing. We print it.
- The missing number can be **`1` or `n`** too. This is important: the ends are where code slips.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long findMissing(int n, const vector<int>& tickets) {
    // tickets has n - 1 different numbers from 1 to n; return the missing one
}
```

We return `long long`, because the sums we may use can get big.

### Questions about the stubs

- Can `n` be `1`? **No**, `n ≥ 2`, so there is at least one stub.
- Are the stubs sorted? **No**, any order.
- Can a stub repeat? **No**, all are different.
- How big is `n`? **Up to `10^5`.**

### Questions about the output

- Is there always exactly one answer? **Yes**.
- Can the answer be `n`? **Yes**, and also `1`.

> **Note:** `1 + 2 + ... + 10^5` is `5000050000`. That is more than `2^31 − 1 = 2147483647`, the biggest `int`. Ask "can it overflow?" every time you add many numbers.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 2, stubs 2       ->  1
```

**Why this example?** The smallest case, and the missing ticket is the first one.

```text
n = 5, stubs 4 1 3 2 ->  5
```

**Why this example?** The missing ticket is the last one, `n`. Any loop that stops at `n - 1` fails here.

```text
n = 7, stubs 5 2 7 1 6 3   ->  4
```

**Why this example?** A random order with the gap in the middle. We will use it for the hand run.

Some observations:

- We know what **should** be there, so we can compare it with what **is** there.
- Each number from `1` to `n` appears **at most once** in the stubs.
- Every number is between `1` and `n`, so a **seen array** with one box per ticket fits.

### Brute force

For each ticket number `t` from `1` to `n`, search all the stubs for `t`. The first `t` we do not find is the answer.

```python
for t in range(1, n + 1):
    found = False
    for x in tickets:
        if x == t:
            found = True
            break
    if not found:
        return t
```

This is correct. But each search can read all `n − 1` stubs, so the worst case is about `5·10^9` comparisons for `n = 10^5`. Too slow.

### Optimal

**First idea: a seen array.** The search "is `t` among the stubs?" is the slow part. A seen array with `n + 1` boxes answers it in one step. Mark `seen[x] = 1` for every stub `x`, then walk `t` from `1` to **`n`** and return the first `t` with `seen[t] == 0`. This is `O(n)` time, with `O(n)` extra memory. It is a fine answer.

**Better still: the sum.** We know the total of the full set: **`1 + 2 + ... + n = n(n + 1) / 2`**. The stubs are the full set minus one number. So:

```text
missing = n(n + 1) / 2 - (sum of the stubs)
```

No array at all, just one running total.

```python
def find_missing(n, tickets):
    expected = n * (n + 1) // 2
    total = 0
    for i in range(len(tickets)):
        total += tickets[i]
    missing = expected - total
    return missing
```

Let's run it by hand on `n = 7` and `5 2 7 1 6 3`, starting from index 0. First, `expected = 7 · 8 / 2 = 28`.

- `i = 0`: `total = 0 + 5 = 5`.
- `i = 1`: `total = 5 + 2 = 7`.
- `i = 2`: `total = 7 + 7 = 14`.
- `i = 3`: `total = 14 + 1 = 15`.
- `i = 4`: `total = 15 + 6 = 21`.
- `i = 5`: `total = 21 + 3 = 24`.

`missing = 28 - 24 = 4`.

A wrong turn worth seeing: in Java, write `int expected = n * (n + 1) / 2;`. For small `n` it works. But from `n = 46341`, the product `n * (n + 1)` passes `2147483647` and **wraps around** to a negative number **before** the division. For every `n` from `46341` to `65535` the answer comes out wrong. For a few bigger `n` the wrap happens to cancel out, which only makes the bug harder to see. The fix is to make it 64-bit **before** multiplying: `(long) n * (n + 1) / 2`. Writing `long expected = n * (n + 1) / 2;` is not enough, because the multiplication still happens in `int`. **Lesson: the type of the result does not protect the calculation; cast one operand first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `expected` and `total` 64-bit in C++ and Java? Yes.
- Is `n` cast to 64-bit **before** the multiplication? Yes.
- Does the loop read all `n − 1` stubs? Yes.
- Does the method work when the missing ticket is `1` or `n`? Yes; the sum does not care where the gap is.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the running total, then the subtraction.

[[visual:missing-ticket-dry-run]]

### What is the time complexity?

One pass over the `n − 1` stubs, so the time complexity is `O(n)`. The seen array way is also `O(n)`.

### What is the space complexity?

`O(1)` extra for the sum way. The seen array way needs `O(n)`.

### Interesting observations

- The brute force searched for each number. The seen array **remembered** which numbers came. The sum **squeezed** all that memory into one number.
- The sum way works only because exactly one number is missing and nothing repeats. If one is missing **and** one repeated, the sum alone cannot tell them apart, but the seen array still can.
- Both methods treat the ends `1` and `n` like any other number, as long as the seen walk goes up to `n`.

### Common mistakes

- Using `int` for the sums. It can break from `n = 46341` on.
- Casting after the multiplication instead of before.
- A seen walk from `1` to `n − 1`, which misses ticket `n`.
- A seen array of size `n`, so `seen[n]` is out of range.

### Edge cases our tests check

`n = 2` with either ticket lost, ticket `1` lost, ticket `n` lost, sorted and reversed stubs, `n = 46341` (the first `n` where the `int` product wraps), and `n = 10^5`.

### Interview follow-ups

- "Can you do it without the sum, still in `O(1)` memory?" Yes, with XOR, which you will meet with bit tricks.
- "Two numbers are missing. Now what?" The seen array still works directly; the sum alone is not enough.

**Reflection links a new idea to an old one: the sum trick is the running total you already know, compared against a total you can compute.**
