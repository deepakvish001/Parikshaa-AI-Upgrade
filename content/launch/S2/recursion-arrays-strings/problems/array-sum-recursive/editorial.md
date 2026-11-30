## Problem

**Given `n` cash-book entries (positive, negative or zero), print their total, using a recursive function `sumFrom(a, i)` that adds `a[i]` to the total of everything after it.**

```text
Input                  Output
5                      310
120 -45 300 -75 10
```

`120 - 45 + 300 - 75 + 10 = 310`. Money in and money out cancel part of each other, and 310 rupees are left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a sum, the two questions that matter are "can the values be negative?" and "how big can the total get?". The second one decides the data type.

Let's break the statement into its **key parts**:

- We get **one array** of `n` entries on one line.
- We print **one number: the total**.
- We must write `sumFrom(a, i)` **recursively**, with **an index** `i` that says where the rest of the array starts.
- The array goes **by reference**. We never build a shorter copy for the next call.

Before any logic, let's write the shape of the code:

```cpp
long long sumFrom(const vector<long long>& a, int i) {
    // base case: nothing left
    // recursive case: a[i] plus the total of the rest
}
```

We don't know the body yet. But we know what goes in (the array and an index), what comes out (one total), and that the first call is `sumFrom(a, 0)`.

### Questions about the array

- Can the array be empty? **No.** `n ≥ 1`.
- How long can it be? **5000**, so the recursion is at most 5001 calls deep.
- Can an entry be negative? **Yes.** Money out is negative.
- Can an entry be zero? **Yes.**

### Questions about the total

- How big can the total be? **Up to `5000 · 10^9 = 5 · 10^12`**, and as small as `-5 · 10^12`.
- Does that fit in a 32-bit `int`? **No.** Three entries of `10^9` already pass `2^31 - 1`. We use `long long` in C++ and `long` in Java.

> **Note:** Each entry fits in an `int`, but the total does not. "Every input fits" does not mean "every answer fits". Always ask about the answer's range too.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1
7        ->  7
```

**Why this example?** It is the smallest array. The only call that adds something is `sumFrom(a, 0) = 7 + sumFrom(a, 1)`, and `sumFrom(a, 1)` must be 0.

```text
3
1 2 1000 ->  1003
```

**Why this example?** The biggest value is the **last** one. A base case that stops one step too early gives 3, which is far from 1003, so the mistake is easy to see.

```text
5
120 -45 300 -75 10  ->  310
```

**Why this example?** It mixes money in and money out, it is short enough to follow by hand, and the totals of the parts change sign on the way back. We will use it for our hand run.

Some observations:

- The total of `a[i ..]` is `a[i]` plus the total of `a[i + 1 ..]`. A big question is built from a slightly smaller one.
- Every call moves `i` one step to the right, so the calls always reach `i == n`.
- When `i == n`, the part is **empty**, and an empty part adds 0.

### Brute force

The simplest idea is a loop, exactly as in the arrays chapter:

```python
total = 0
for x in a:
    total += x
```

This is correct and `O(n)`. It is also what you would write in contest code. But this problem is practice for the recursive form, and the same "index plus the rest" idea will carry you through palindromes, fast power and later trees. So let's build it.

### Optimal

We use the **leap of faith**. Suppose `sumFrom(a, i + 1)` already returns the total of `a[i + 1 ..]`. Then `sumFrom(a, i)` only adds `a[i]`:

```python
def sum_from(a, i):
    if i == len(a):
        return 0
    rest = sum_from(a, i + 1)
    return a[i] + rest
```

The **base case** is `i == n`: nothing is left, return 0. The **recursive case** trusts the call on `i + 1` and adds one value. We do not trace the whole chain in our head; we only check that one step is right and that the base case is right.

Let's run it by hand on `120 -45 300 -75 10`, starting from the first call:

```text
sumFrom(a, 0) waits for sumFrom(a, 1)            returns 120 + 190 = 310
  sumFrom(a, 1) waits for sumFrom(a, 2)          returns -45 + 235 = 190
    sumFrom(a, 2) waits for sumFrom(a, 3)        returns 300 + -65 = 235
      sumFrom(a, 3) waits for sumFrom(a, 4)      returns -75 + 10 = -65
        sumFrom(a, 4) waits for sumFrom(a, 5)    returns 10 + 0 = 10
          sumFrom(a, 5): base case               returns 0
```

- `sumFrom(a, 5)` is the base case and returns 0.
- `sumFrom(a, 4)` gets `rest = 0` and returns 10.
- `sumFrom(a, 3)` gets `rest = 10` and returns -65.
- `sumFrom(a, 2)` gets `rest = -65` and returns 235.
- `sumFrom(a, 1)` gets `rest = 235` and returns 190.
- `sumFrom(a, 0)` gets `rest = 190` and returns 310. We print 310.

> **Note:** The array is not copied in any of these 6 calls. Each frame holds only a reference to the same array and its own `i`. A version that calls itself on `a[1:]` would copy 4, then 3, then 2 values: about `n²/2` values in total, which for 5000 entries is 12.5 million copies.

A wrong turn worth seeing: many people write the base case as `if i == n - 1: return 0`, because "the last index is `n - 1`". It looks natural, but it says the part that **starts** at the last index is empty. It is not: it holds `a[n - 1]`. On `1 2 1000` this prints 3. **Lesson: the base case is about what is left. "Nothing left" is `i == n`; "one value left" is `i == n - 1`, and then you must return `a[n - 1]`, not 0.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case use `i == n`, not `i == n - 1`? Yes.
- Is the total a 64-bit type (`long long` / `long`)? Yes.
- Is the array passed by reference in C++ (`const vector<long long>&`)? Yes, so no call copies it.
- Is the depth safe? At most 5001 frames. In Python we raise the limit with `sys.setrecursionlimit(20000)`.
- In JavaScript, is a normal number exact? Yes: every partial total is at most `5 · 10^12` in size, far below `2^53`.

[[code-tabs]]

Notice how short this part is. The real work was in the base case and the type.

## Testing / Reflection

Let's watch the code on the first sample: the calls go down to the base case, and the totals come back up one frame at a time.

[[visual:array-sum-recursive-dry-run]]

### What is the time complexity?

There are `n + 1` calls, and each does `O(1)` work: one comparison, one addition. So the time complexity is `O(n)`.

### What is the space complexity?

The call stack holds up to `n + 1` frames at the deepest point, so `O(n)` extra space. The loop version needs only `O(1)`. That is the price of recursion.

### Interesting observations

- The recursion adds the values **on the way back**: `a[4]` is added first, `a[0]` last. For a sum the order does not matter, but for printing it would.
- The base case `i == n` returns the **identity** of addition, 0. A product would return 1, a count would return 0.
- Recursion depth is the real limit here. That is why `n` stops at 5000; for `n = 10^6` you would use the loop.

### Common mistakes

- Base case `i == n - 1` returning 0: the last value is lost.
- An `int` total: it wraps once it passes `2^31 - 1`.
- Passing `a[1:]` or a new vector each call: correct, but `O(n²)` time and memory.
- Forgetting the base case: the index runs past the end and the program crashes.

### Edge cases our tests check

One entry, all zero, all negative, the largest value at the end, totals of exactly `2^31` and `-2^31 - 1`, totals of `±5 · 10^12`, and arrays of 5000 entries for the deepest recursion.

### Interview follow-ups

- "Do it with the recursion going from the end, `sumUpTo(a, i)` = `sumUpTo(a, i - 1) + a[i]`." The base case becomes `i < 0`.
- "What if `n` is 10^6?" Use a loop, or split the array in halves so the depth is about 20.

**Reflection links a new idea to an old one: the loop that adds values into `total` and the recursion that adds `a[i]` to the rest compute the same thing; the loop keeps the running total in a variable, the recursion keeps it on the call stack.**
