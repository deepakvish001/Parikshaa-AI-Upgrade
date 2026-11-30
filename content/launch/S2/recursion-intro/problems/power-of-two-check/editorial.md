## Problem

**For each `n`, print `YES` if `n` is a power of two (1, 2, 4, 8, ...) and `NO` otherwise, using a recursive function `isPowerOfTwo(n)`.**

```text
Input    Output
3        YES
8        YES
1        NO
12
```

A knockout with 8 teams goes 8, 4, 2, 1: no byes. With 1 team, that team is the champion. With 12 teams the rounds go 12, 6, 3, and 3 teams cannot be paired.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is 1 a power of two?" sounds silly, but the answer (yes, `2^0`) changes the base case.

Let's break the statement into its **key parts**:

- We get `t` **numbers**, one per line.
- For each, we print **`YES` or `NO`**, the exact words in capitals.
- A power of two is **1, 2, 4, 8, 16, ...**, and **1 counts**.
- We must use **recursion**: the answer for `n` comes from the answer for a smaller number.

Before any logic, let's write the shape of the code:

```cpp
bool isPowerOfTwo(long long n) {
    // base cases: when do we know the answer at once?
    // recursive case: which smaller number has the same answer?
}
```

This function returns **true or false**. A recursion does not have to return a number.

### Questions about the input

- Can `n` be 0? **No**, `n ≥ 1`. Good, because halving 0 would never reach 1.
- How big can `n` be? **10^18.** It needs a 64-bit type: `long long` in C++, `long` in Java, `BigInt` in JavaScript.
- How deep does the recursion go? Each call halves `n`, and `2^60` is already above 10^18, so **at most 60 calls**.

> **Note:** A recursion that halves its input is very shallow. Even 10^18 needs only about 60 frames, so the stack is never a worry here.

### Questions about the output

- One word per line, `YES` or `NO`.
- Every number has an answer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1   ->  YES
```

**Why this example?** It is the smallest input and a base case. Code that starts its powers at 2 gets it wrong.

```text
8   ->  YES     (8, 4, 2, 1)
```

**Why this example?** It is a power of two that needs a few halvings before it reaches 1, so it tests the recursive case.

```text
12  ->  NO      (12, 6, 3)
```

**Why this example?** 12 is even, so a quick "is it even?" check says yes. Only after two halvings do we reach the odd number 3. This catches the shortcut.

We will use the first sample, 8, 1 and 12, for our hand run.

Some observations:

- If `n` is even, `n` is a power of two **exactly when** `n / 2` is. A tournament with `n` teams is fine if the next round, with `n / 2` teams, is fine.
- If `n` is odd and bigger than 1, it **cannot** be a power of two: every power of two above 1 is even.
- `n = 1` is the end: the champion.

### Brute force

There are only 60 powers of two up to 10^18, so we can list them all and look `n` up:

```python
powers = []
p = 1
while p <= 10**18:
    powers.append(p)
    p *= 2
answer = n in powers
```

This is correct and fast. But it builds a table, and it does not use the idea of the problem: one round at a time.

### Optimal

Let's use the **leap of faith**. Suppose `isPowerOfTwo` already works for smaller numbers. For an even `n`, the answer is simply `isPowerOfTwo(n / 2)`. We only need to know when to stop:

```python
def is_power_of_two(n):
    if n == 1:
        return True
    if n % 2 == 1:
        return False
    half = n // 2
    return is_power_of_two(half)
```

There are **two base cases**: `n == 1` gives true, and an odd `n` gives false. The order matters: 1 is odd too, so we must check `n == 1` **first**. The **recursive case** halves `n`, which always moves towards 1 or an odd number.

Let's run it by hand on 12, starting from the first call:

```text
isPowerOfTwo(12): even, ask isPowerOfTwo(6)
  isPowerOfTwo(6): even, ask isPowerOfTwo(3)
    isPowerOfTwo(3): odd, base case -> false
  isPowerOfTwo(6) returns false
isPowerOfTwo(12) returns false -> NO
```

- `isPowerOfTwo(12)`: 12 is not 1 and not odd, so it asks about 6.
- `isPowerOfTwo(6)`: it asks about 3.
- `isPowerOfTwo(3)`: 3 is odd, so it returns false at once.
- The false travels back up unchanged, and we print `NO`.

For 8 the calls go 8, 4, 2, 1, and the base case `n == 1` returns true, which travels back up: `YES`.

> **Note:** Here the frames do no work on the way back. Each one just returns what the call below it returned. The answer is decided at the bottom of the stack.

A wrong turn worth seeing: "a power of two is even", so someone writes `return n % 2 == 0`. It says `YES` for 12 and `NO` for 1. **Lesson: one check on `n` is not enough when the property depends on all of `n`'s halvings. Recursion lets us check every round.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `n == 1` checked before the odd check? Yes.
- Does every path return true or false? Yes: two base cases and the recursive return.
- Is `n` 64-bit (`BigInt` in JavaScript)? Yes.
- Do we print `YES` / `NO` exactly? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in choosing the two base cases and their order.

## Testing / Reflection

Let's watch the code on the first sample: 8 halves down to 1, 1 is a base case, and 12 stops at 3.

[[visual:power-of-two-dry-run]]

### What is the time complexity?

Each call halves `n`, so one number takes `O(log n)` calls, at most 60. For all numbers the time complexity is `O(t · log n)`.

### What is the space complexity?

The stack holds at most about 60 frames, so `O(log n)`, which is tiny.

### Interesting observations

- A recursion can have **more than one** base case, and their order can matter.
- Halving is the fastest way to shrink an input: 10^18 becomes 1 in 60 steps. Compare this with `n - 1` recursions, which would need 10^18 frames.
- The answer is passed back up unchanged. Not every recursion combines results on the way back.

### Common mistakes

- Saying 1 is not a power of two (base case at `n == 2`).
- Checking "even" only once, without recursing.
- Checking odd before `n == 1`, so 1 returns false.
- Reading 10^18 into a 32-bit `int`, or into a normal JavaScript number.

### Edge cases our tests check

`n = 1`, 2 and 3, even numbers that are not powers (6, 12, 24, 768), numbers right next to powers (1023, 1025), `2^58`, `2^59`, and 10^18 itself.

### Interview follow-ups

- "Do it in `O(1)`." A power of two has exactly one 1-bit, so `n & (n - 1) == 0` for `n ≥ 1`.
- "Return the exponent `k` with `n = 2^k`, or -1." Count the halvings on the way back up.

**Reflection links a new idea to an old one: "keep halving while even" is a loop you could write, but the recursion says the rule directly: `n` is a power of two exactly when `n / 2` is.**
