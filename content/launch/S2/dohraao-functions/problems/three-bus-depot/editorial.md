## Problem

**Three buses leave a depot every `a`, `b` and `c` minutes (each from 1 to 10^6), and all three leave together at minute 0. For each depot, print the first minute after 0 when all three leave together again: `lcmOf(lcmOf(a, b), c)`, done in 64 bits inside a `solve()` function.**

```text
Input          Output
3              60
4 6 10         7
7 7 7          45
5 3 9
```

For `4 6 10`, the departure times of the three routes first meet at 60. Three equal gaps of 7 meet every 7 minutes. For `5 3 9`, 5 and 3 meet at 15, and 15 and 9 meet at 45.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, say what kind of number the answer is before you think about code: "a time that is a multiple of `a`, of `b` and of `c`, the smallest one". Once you say "smallest common multiple", the tool is named.

Let's break the statement into its **key parts**:

- We get `t` **depots**, each with three gaps `a b c`.
- A bus of the first route leaves at every **multiple of `a`**. The same for `b` and `c`.
- We want the **smallest time above 0** that is a multiple of all three. That is the **lcm** of `a`, `b` and `c`.
- The problem asks for **three functions**: `gcdOf`, `lcmOf`, and `solve()` for one test case.

Before any logic, let's write the shape of the code:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid's rule
}

long long lcmOf(long long a, long long b) {
    // a / gcdOf(a, b) * b
}

void solve() {
    // read a b c, print lcmOf(lcmOf(a, b), c)
}
```

`main` only reads `t` and calls `solve()` `t` times. Each function has one job.

### Questions about the gaps

- Can a gap be 1? **Yes.** A bus every minute meets every other route at that route's own gap.
- Can two or three gaps be equal? **Yes**, like `7 7 7`. Then the answer is just 7.
- How big can a gap be? **Up to 10^6.** Small, but see the next question.

### Questions about the answer

- How big can the answer be? **Close to 10^18.** For `1000000 999999 999997` the three gaps share no factor, so the answer is their product, `999996000003000000`. That is far past the 32-bit limit of about 2.1·10^9, so we use `long long` in C++, `long` in Java and `BigInt` in JavaScript.
- Is there always an answer? **Yes**: `a · b · c` is always a common multiple, so the lcm is at most that.

> **Note:** "How big can the answer get?" is a separate question from "how big is the input?". Here the input is small and the answer is huge.

## Coming Up With The Solution

Let's look at a few examples.

```text
4 6 10  ->  60
```

**Why this example?** Every pair shares a factor 2, but in different ways. It is the example that breaks the most common wrong formula, as we will see.

```text
7 7 7   ->  7
```

**Why this example?** All gaps are equal. The answer is the gap itself, and a good method needs no special case for it.

```text
5 3 9   ->  45
```

**Why this example?** 3 divides 9, so the third bus adds only a factor of 3. It shows that the answer is not always the product (`5 · 3 · 9 = 135`).

We will hand run `4 6 10`. It is small enough to check with the departure lists, and it has the trap.

Some observations:

- A time when the first two routes meet is a multiple of `lcm(a, b)`. So **all three meet exactly at the multiples of `lcm(lcm(a, b), c)`**.
- The order does not matter: `lcm(lcm(a, b), c) = lcm(a, lcm(b, c))`.
- The answer is at least the biggest gap, and at most `a · b · c`.

### Brute force

The most direct idea: walk the departure times of the route with the biggest gap, and stop at the first one that the other two gaps also divide.

```python
step = max(a, b, c)
time = step
while time % a != 0 or time % b != 0 or time % c != 0:
    time += step
```

This is correct, but count the steps: for `1000000 999999 999997` it walks about 10^12 times. Far too slow. A second correct idea is the school method: break each gap into primes and take every prime with its highest power. It is fast for gaps up to 10^6, and our checker uses it, but it is long to write. We already have a better tool.

### Optimal

From the last chapter: `lcm(a, b) = a / gcd(a, b) · b`. **Divide first, then multiply**: `a / gcd` is a whole number, so the product never grows past the answer.

```python
def lcm_of(a, b):
    return a // gcd_of(a, b) * b
```

For three numbers, use the observation: first the lcm of two, then the lcm of that with the third.

```python
def solve(tokens, out):
    a, b, c = int(next(tokens)), int(next(tokens)), int(next(tokens))
    ab = lcm_of(a, b)
    answer = lcm_of(ab, c)
    out.append(str(answer))
```

Let's hand run `4 6 10`, starting from the first call:

- `lcm_of(4, 6)`: `gcd_of(4, 6) = 2`, so `4 // 2 * 6 = 12`. Check: route 1 leaves at 4, 8, **12**; route 2 at 6, **12**. Yes, `ab = 12`.
- `lcm_of(12, 10)`: `gcd_of(12, 10) = 2`, so `12 // 2 * 10 = 60`. So `answer = 60`.
- We print 60.

A wrong turn worth seeing: for two numbers `lcm = a · b / gcd`, so it is tempting to write `a · b · c / gcd(a, b, c)` for three. For `4 6 10` the gcd of all three is 2, and `240 / 2 = 120`. **But the buses meet at 60, not 120!** Each pair shares a factor 2, and dividing by 2 once removes only one of them. **Lesson: a formula for two numbers does not stretch to three by adding a letter. Build the three-number answer from the two-number tool.**

> **Note:** The other trap is the type. The formula can be perfect and still print garbage if `lcmOf` uses `int`: `lcmOf(a, b)` alone can be 10^12.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the parameters and return type of `gcdOf` and `lcmOf` 64-bit? Yes, not only the variable in `main`.
- Do we divide before we multiply in `lcmOf`? Yes.
- Does `solve()` read exactly three numbers and print exactly one line? Yes.
- Does `main` call `solve()` exactly `t` times? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in finding the right way to join two lcms.

## Testing / Reflection

Let's watch the code on the first sample: the lcm of the first two gaps, then with the third, then the print.

[[visual:three-buses-dry-run]]

### What is the time complexity?

Each `lcmOf` calls Euclid once, which takes `O(log 10^12)` rounds at most (the first argument of the second call can be 10^12). So each depot is `O(log 10^12)` and the time complexity is `O(t · log 10^12)` overall.

### What is the space complexity?

`O(1)` extra for the logic, plus the output text.

### Interesting observations

- `lcm` is built for two numbers, and we got three by calling it twice. The same trick gives `n` numbers.
- Dividing first keeps every middle value at most the final answer, so 64 bits are always enough here.
- `solve()` makes `main` tiny: read `t`, call `solve()` `t` times.

### Common mistakes

- Using `a · b · c / gcd(a, b, c)`, which is wrong whenever pairs share factors in different ways.
- Writing `lcmOf` with `int`, or multiplying before dividing.
- Walking minute by minute, which needs up to 10^12 steps.
- Reading `a`, `b`, `c` as 64-bit in `main` but declaring `int` parameters in `lcmOf`.

### Edge cases our tests check

All gaps 1, all gaps equal, two gaps equal, one gap dividing the others, pairs that share different factors, three gaps with no common factor near 10^6 (answers close to 10^18), and 20,000 depots in one input.

### Interview follow-ups

- "What if there are `n` routes?" Start with `answer = 1` and do `answer = lcmOf(answer, gap)` for each route.
- "What if the answer can pass 10^18?" Then even 64 bits are not enough; check with a division before you multiply, or use big integers.

**Reflection links a new idea to an old one: the lcm of three numbers is just the two-number tool used twice, and a trusted small tool is safer than a new formula.**
