## Problem

**String `i` of a balcony blinks every `i` seconds, for `i = 1, 2, ..., n`. Print the first second after 0 when all of them blink together: the lcm of 1, 2, ..., n. Build it with `gcdOf`, `lcmOf` and `lcmOneTo`.**

```text
Input          Output
3              1
1              12
4              60
6
```

With one string the answer is `1`. For 4 strings, `12` is the first number that 1, 2, 3 and 4 all divide. For 6 strings, `12` fails because 5 does not divide it, and the first number that works is `60`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is "How big can the answer get?", because it decides the data type, and the data type decides whether the code is right.

Let's break the statement into its **key parts**:

- We get `t` **balconies**, and each one has one number `n`.
- String `i` blinks at seconds `i`, `2i`, `3i`, ... So string `i` blinks at second `m` exactly when **`i` divides `m`**.
- All strings blink together at second `m` when **every `i` from 1 to `n` divides `m`**. Such an `m` is a **common multiple** of 1, 2, ..., n.
- We want the **first** such second after 0: the **least** common multiple, `lcm(1, 2, ..., n)`.
- The problem asks for **three functions**: `gcdOf`, `lcmOf` (which uses `gcdOf`) and `lcmOneTo` (which uses `lcmOf`).

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long gcdOf(long long a, long long b) {
    // greatest common divisor of a and b
}

long long lcmOf(long long a, long long b) {
    // least common multiple of a and b, using gcdOf
}

long long lcmOneTo(int n) {
    // lcm of 1, 2, ..., n, using lcmOf
}
```

We don't know the bodies yet. But we see a chain: each function is built on the one above it.

### Questions about n

- Can `n` be 1? **Yes**. One string blinks every second, so the answer is 1.
- How big can `n` be? **Up to 40.**
- How many balconies? **Up to 40**, and two balconies can have the same `n`.
- Does the order of the strings matter? **No**. "Every `i` divides `m`" is the same question in any order, so we may add the strings in whatever order is easiest: 1, 2, 3, ... is fine.
- Is second 0 an answer? **No**. Every number divides 0, so all strings "blink together" at 0. That is the start, and the statement asks for the next time. So the answer is the smallest **positive** common multiple.

### Questions about the output

- How big can the answer be? **5342931457063200** for `n = 40`. That is about `5.3 · 10^15`.
- Does it fit in a 32-bit `int`? **No**. An `int` holds at most `2147483647`, about `2.1 · 10^9`. The answer already passes that at `n = 23`.
- Does it fit in a 64-bit `long long` / `long`? **Yes**, with lots of room: the limit is about `9.2 · 10^18`.

> **Note:** The small input `n ≤ 40` hides a big output. When the output grows much faster than the input, always estimate the biggest answer before choosing a type.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4   ->  12
```

**Why this example?** It is small enough to check by hand, and it kills the most tempting wrong idea. Many people first think "multiply 1 · 2 · 3 · 4 = 24". But 12 already works: `12 / 1`, `12 / 2`, `12 / 3` and `12 / 4` are all whole numbers.

```text
6   ->  60
```

**Why this example?** Look at how the answer grows: lcm(1..4) = 12, lcm(1..5) = 60, lcm(1..6) = 60. Adding string 6 changes **nothing**, because 60 is already divisible by 2 and by 3, so it is divisible by 6. Not every new string makes the answer bigger.

```text
1   ->  1
```

**Why this example?** It is the smallest case. The loop over strings 2 to `n` does not run at all, so the starting value of our answer must already be correct. That means the answer must start at 1, not 0.

```text
10  ->  2520
```

**Why this example?** It is a medium case: 2520 is the smallest number that 1 to 10 all divide. It is far smaller than `10! = 3628800`, which shows again that the product is the wrong idea.

We will use the first sample (`1`, `4`, `6`) for our hand run: it has the "no loop" case, a case where the answer grows each time, and a case where one step adds nothing.

Some observations:

- The answer is a multiple of every `i` from 1 to `n`, so it is at least `n`.
- `n!` is always **a** common multiple, so the answer is at most `n!`. But it is usually much smaller.
- When a new number `i` has nothing new to add (like 6 after 2 and 3 are in), the answer stays the same.

### Brute force

The most direct idea follows the story: watch the clock. Check second `m = 1, 2, 3, ...` and stop at the first `m` that every `i` divides.

```python
def lcm_one_to(n):
    m = 1
    while True:
        ok = True
        for i in range(1, n + 1):
            if m % i != 0:
                ok = False
                break
        if ok:
            return m
        m += 1
```

Let's run it by hand for `n = 4`, starting from `m = 1`:

- `m = 1`: `1 % 2 = 1`, fails.
- `m = 2`: `2 % 3 = 2`, fails. `m = 3`: `3 % 2 = 1`, fails. `m = 4`: `4 % 3 = 1`, fails.
- `m = 5` to `m = 11`: each one fails on 2, 3 or 4.
- `m = 12`: `12 % 1 = 0`, `12 % 2 = 0`, `12 % 3 = 0`, `12 % 4 = 0`. All pass, so we return 12.

This is correct, and for `n = 4` it is quick. But the loop runs about `answer` times. For `n = 40` that is about `5.3 · 10^15` seconds to check. Even at 10^9 checks per second, it would take about two months.

Where does the time go? We check every second, but almost all of them are useless. If 4 must divide the answer, only every fourth second can possibly work. So there must be a way to **jump** instead of walking one second at a time.

### Better

Let's build the answer **one string at a time** instead of searching for it all at once. Suppose we already know `ans = lcm(1, ..., i − 1)`. When string `i` joins, the new answer must be a multiple of `ans` (to keep all the old strings happy) and also a multiple of `i`. The smallest number that is a multiple of both is `lcm(ans, i)`. So:

**`lcm(1, ..., i) = lcm(lcm(1, ..., i − 1), i)`**

That turns one big question into `n − 1` small ones, each about only **two** numbers.

How do we get the lcm of two numbers without a new tool? Walk the multiples of `ans` (`ans`, `2 · ans`, `3 · ans`, ...) until one is divisible by `i`. We only look at multiples of `ans`, so the old strings stay happy at every stop. And `i · ans` always works, so this takes at most `i` steps.

```python
def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        m = ans
        while m % i != 0:
            m += ans
        ans = m
    return ans
```

Let's run it by hand for `n = 6`, starting from `ans = 1`:

- String 2: try `1` (no), `2` (yes). `ans = 2`.
- String 3: try `2`, `4` (no), `6` (yes). `ans = 6`.
- String 4: try `6` (no), `12` (yes). `ans = 12`.
- String 5: try `12`, `24`, `36`, `48` (no), `60` (yes). `ans = 60`.
- String 6: `60 % 6 = 0` at once. `ans = 60`.

For `n ≤ 40` this walk takes at most `2 + 3 + ... + 40`, about 820 steps: fast enough here. But it has a weak spot. The number of steps for one pair depends on how big `i` is. For two big numbers like `10^9` and `999999999` it would need about 10^9 steps. A tool that only works because our numbers happen to be small is a tool that breaks in the next problem.

### Optimal

The lesson gives us a tool that never has this weak spot: **`gcd(a, b) × lcm(a, b) = a × b`**, so `lcm = a × b / gcd`. And Euclid finds the gcd in a few dozen steps, even for huge numbers: `gcd(a, b) = gcd(b, a % b)`, and `gcd(a, 0) = a`.

Why does the formula hold? The gcd is exactly the part that `a` and `b` share. Multiplying `a × b` counts that shared part twice, and dividing by the gcd removes the extra copy. For `a = 12` and `b = 8`: they share `4`, and `12 × 8 / 4 = 24`, which is indeed the smallest number that both 12 and 8 divide.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    return a // gcd_of(a, b) * b


def lcm_one_to(n):
    ans = 1
    for i in range(2, n + 1):
        ans = lcm_of(ans, i)
    return ans
```

Notice the order inside `lcm_of`: **divide first, then multiply**. `a / gcd` is always a whole number and is never bigger than `a`, so the middle value never gets bigger than the final answer.

> **Note:** Is `a * b / gcd` really dangerous here? We checked: the biggest product `ans * i` for `n ≤ 40` is `lcm(1..39) · 40`, about `2.1 · 10^17`, which still fits in 64 bits. So the product order would also pass these tests. Keep the divide-first habit anyway: in other problems the numbers may be 10^12, and then the product passes 10^24.

Let's run it by hand for `n = 6`, starting from `ans = 1`:

- `i = 2`: `gcd(1, 2) = 1`, so `ans = 1 / 1 · 2 = 2`.
- `i = 3`: `gcd(2, 3) = 1`, so `ans = 2 / 1 · 3 = 6`.
- `i = 4`: `gcd(6, 4) = 2`, so `ans = 6 / 2 · 4 = 12`.
- `i = 5`: `gcd(12, 5) = 1`, so `ans = 12 / 1 · 5 = 60`.
- `i = 6`: `gcd(60, 6) = 6`, so `ans = 60 / 6 · 6 = 60`. Nothing new, as we expected.

Let's also look inside one `gcdOf` call, so Euclid does not feel like magic. `gcdOf(12, 5)`: `12 % 5 = 2`, so we move to `(5, 2)`. `5 % 2 = 1`, so `(2, 1)`. `2 % 1 = 0`, so `(1, 0)`, and the answer is 1. Three steps. Compare that with the better walk for string 5, which tried five multiples. For small numbers the two are close; for big numbers Euclid wins by miles, because the numbers shrink at least by half every two steps.

A wrong turn worth seeing: "the answer must contain every prime up to `n`, so multiply the primes". For `n = 6` that gives `2 · 3 · 5 = 30`. But 30 is not divisible by 4. **The primes are not enough: 4 needs two 2s, 8 needs three, 9 needs two 3s.** The true answer uses the **highest power** of each prime that is at most `n`. For `n = 40`: `32 · 27 · 25 · 7 · 11 · 13 · 17 · 19 · 23 · 29 · 31 · 37 = 5342931457063200`. **Lesson: when you guess a formula, test it on a number like 4 or 8 that has a repeated prime factor.** The good news is that the running lcm does all of this for us without ever thinking about primes: `gcdOf` quietly removes the factors that are already there.

Let's recap what we found:

1. `lcm(1..i) = lcmOf(lcm(1..i − 1), i)`, starting from `ans = 1`.
2. `lcmOf(a, b) = a / gcdOf(a, b) * b`, divide first.
3. Keep `ans` in a 64-bit integer: the answer passes `int` at `n = 23`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `ans` start at 1, so `n = 1` prints 1? Yes.
- Does the loop include `n` itself (`i <= n`)? Yes.
- Is `ans` a `long long` (C++) / `long` (Java)? Yes, and so are the parameters of `gcdOf` and `lcmOf`.
- Are our functions named `gcdOf` and `lcmOf`, not `gcd` and `lcm`? Yes. In C++ with `using namespace std`, a function called `lcm` can clash with the library's `std::lcm`.
- Does `gcdOf` stop when `b` becomes 0 and return `a`? Yes.
- Do we print one line per balcony, in the order of the input? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each string that joins, the new value of `ans`, and each answer that is printed.

[[visual:lcm-one-to-n-dry-run]]

### What is the time complexity?

`lcmOneTo(n)` calls `lcmOf` `n − 1` times. Each call runs Euclid, which takes `O(log A)` steps, where `A` is the size of the numbers (a few dozen steps at most). So one balcony costs `O(n log A)` and all of them cost `O(t · n log A)`: about 40 · 40 · 30 = 48,000 tiny steps, far below any time limit.

### What is the space complexity?

`O(1)` extra: a few variables. We keep the output text, which is `O(t)` lines.

### Interesting observations

- The brute force searched for the answer; the better and optimal ideas **build** it. Building step by step is often much faster than searching.
- The better idea and the optimal idea give the same numbers at every step. Only the way of finding `lcm(ans, i)` changed: walking multiples against Euclid.
- `lcm` of many numbers is just `lcmOf` of two numbers, used again and again: the same trick as `maxOfThree` built from `maxOfTwo`.
- The answer only grows at prime powers: at 2, 3, 4, 5, 7, 8, 9, 11, 13, 16, ... At other `n` (like 6, 10, 12, 14, 15) it stays the same.
- `n!` is a common multiple but wastes factors: `10! = 3628800` against the real `2520`.
- In JavaScript, a `Number` holds whole numbers exactly up to `2^53 ≈ 9 · 10^15`. Our largest answer, about `5.3 · 10^15`, is just under it. One more prime (`n = 41`) would push it past.

> **Note:** You learn a formula much better when you test it on purpose. Before you trust `lcmOneTo`, check three values you can verify by hand: `n = 1` gives 1, `n = 4` gives 12, `n = 10` gives 2520.

### Common mistakes

- Multiplying `1 · 2 · ... · n`. It is a common multiple, but not the least one, so it fails from `n = 4`.
- Multiplying only the primes up to `n`. It forgets prime powers like 4, 8 and 9.
- Keeping the answer in an `int`. It wraps around from `n = 23`, where the answer `5354228880` passes `2^31 − 1`.
- Starting `ans` at 0. Then every `lcmOf(0, i)` is 0, and every answer prints 0.
- Naming your C++ function `lcm` or `gcd` with `using namespace std`. The call can pick the library version with the wrong types.
- Looping `i` only up to `n − 1`. Then string `n` is never added, and for `n = 4` you print 6 instead of 12. The sample with `n = 4` catches it at once, which is one more reason to run the samples before you submit.

### Edge cases our tests check

`n = 1` and `n = 2`; every `n` from 1 to 40 in one test; `n = 22`, `23`, `24` and `25` around the `int` overflow and the new factor 25; prime powers 7, 8, 9, 16, 27 and 32; `n = 36`, which adds nothing new; and the same `n` many times in one test.

### Interview follow-ups

- "What if `n` were up to 10^6?" The answer would have hundreds of thousands of digits, so you would print it modulo a number such as `10^9 + 7`. Division does not work well with modulo, so you would multiply the highest power of each prime instead.
- "How would you find the lcm of `t` given numbers, not 1 to `n`?" The same running `lcmOf`, with the input numbers in place of `i`.
- "And the gcd of many numbers?" A running `gcdOf`, starting from 0, because `gcd(0, x) = x`.
- "Two buses leave every `a` and every `b` minutes. When do they first leave together?" That is exactly `lcmOf(a, b)`, the two-number version of this problem.

**Reflection links a new idea to an old one: the lcm of many numbers is the lcm of two numbers repeated, just as the maximum of many numbers is the maximum of two repeated.**
