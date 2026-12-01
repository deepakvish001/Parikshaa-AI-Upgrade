## Problem

**For each fraction `p/q` (with `0 ≤ p ≤ 10^12` and `1 ≤ q ≤ 10^12`), print it in lowest terms. Use `gcdOf(a, b)` and a function `printLowest(p, q)` that divides both sides by the gcd. Zero is printed as `0/1`.**

```text
Input          Output
4              7/3
84 36          0/1
0 9            1/1
13 13          7/20
7 20
```

`84/36`: the gcd is 12, so it becomes `7/3`. `0/9`: the gcd of 0 and 9 is 9, so it becomes `0/1`. `13/13` becomes `1/1`. `7/20` is already in lowest terms.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the strange inputs first: "Can the top be zero? Can the fraction be bigger than 1?" Here both answers are yes, and each one changes the code.

Let's break the statement into its **key parts**:

- We get `t` **fractions**, each as two numbers `p q`.
- We print each one in **lowest terms**: no number bigger than 1 divides both sides.
- We divide **both** sides by the **same** number, the gcd. Dividing only one side changes the value of the fraction.
- **Zero is printed as `0/1`.** This is the one case that looks odd at first.

Before any logic, let's write the shape of the code:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid's rule
}

void printLowest(long long p, long long q) {
    // g = gcdOf(p, q); print p / g, "/", q / g
}
```

`printLowest` returns nothing: it only prints. That is why it is `void`. All the maths is inside `gcdOf`.

### Questions about the numbers

- Can `p` be zero? **Yes.** And `0/9` must print `0/1`.
- Can `q` be zero? **No**, `q ≥ 1`, so there is never a division by zero in the input.
- Can `p` be bigger than `q`? **Yes**, like `20/7`. We do not change it into a mixed number. We keep `p` on top.
- How big are the numbers? **Up to 10^12.** That is past the 32-bit `int` limit (about 2.1·10^9), so we use `long long` in C++ and `long` in Java. In JavaScript, a normal number is exact up to about 9·10^15, so it is safe here.

> **Note:** Questions look small, but each answer can change the code. "Can `p` be zero?" decides whether a common gcd method crashes.

### Questions about the output

- One fraction per line, written as `a/b` with no spaces.
- There is always exactly one answer, because lowest terms are unique.

## Coming Up With The Solution

Let's look at a few examples.

```text
84 36  ->  7/3
```

**Why this example?** It is the normal case: both sides share a big factor, 12, and the answer is clearly smaller.

```text
0 9    ->  0/1
```

**Why this example?** It is the zero case. Every number divides 0, so the biggest number that divides both 0 and 9 is 9 itself. Dividing gives `0/1`.

```text
7 20   ->  7/20
```

**Why this example?** It is already in lowest terms. The gcd is 1, and dividing by 1 changes nothing. A good method needs no special case for it.

We will hand run `84 36` and `0 9`. Together they show the normal case and the zero case.

Some observations:

- The answer is `(p / g) / (q / g)` with `g = gcd(p, q)`. Everything depends on finding `g`.
- `g` always divides both sides exactly, so the divisions have no remainder.
- `gcd(0, q) = q`. This is not a special case for Euclid: it falls out of the rule.

### Brute force

The most direct idea: try every `d` from `min(p, q)` down to 1. The first `d` that divides both sides is the gcd.

```python
d = min(p, q)
while p % d != 0 or q % d != 0:
    d -= 1
```

It looks fine on `84 36`: it tries 36, 35, ..., and stops at 12. **But it breaks in two ways.** First, for `0 9`, `min(0, 9) = 0`, so the first step is `p % 0`, a division by zero, and the program crashes. Second, for `999999999989 1000000000000` the gcd is 1, so the loop runs about 10^12 times. That is many minutes, not one second.

**Lesson: before you trust a loop, ask "what is the first value?" and "how many times can it run?". Here the first value can be 0, and the count can be 10^12.**

### Optimal

We use **Euclid's rule** from the last chapter: `gcd(a, b) = gcd(b, a % b)`, and `gcd(a, 0) = a`.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

Then `printLowest` is two divisions:

```python
def print_lowest(p, q, out):
    g = gcd_of(p, q)
    out.append(str(p // g) + "/" + str(q // g))
```

Let's hand run `84 36`, starting from the first loop round:

- `a = 84, b = 36`: `84 % 36 = 12`, so now `a = 36, b = 12`.
- `a = 36, b = 12`: `36 % 12 = 0`, so now `a = 12, b = 0`.
- `b` is 0, so `gcdOf` returns 12. We print `84 / 12 = 7` and `36 / 12 = 3`: `7/3`.

And `0 9`:

- `a = 0, b = 9`: `0 % 9 = 0`, so now `a = 9, b = 0`.
- `b` is 0, so `gcdOf` returns 9. We print `0 / 9 = 0` and `9 / 9 = 1`: `0/1`.

No `if` for zero was needed. Euclid's first step just swaps the numbers.

> **Note:** Euclid is fast because the numbers shrink very quickly. Even for values near 10^12 it needs at most about 60 rounds.

A wrong turn worth seeing: some people add `if p == 0: print "0/" + q`, thinking zero is "already simple". But `0/9` is not in lowest terms: 9 divides both sides. **Lesson: before you add a special case, check if the general rule already handles it. Here it does, and the special case is the bug.**

## Writing The Solution

If the plan is done, this part is easy. Some sanity checks before we write:

- Do we divide **both** `p` and `q` by `g`? Yes.
- Are `p`, `q` and `g` 64-bit? Yes, in C++, Java and C.
- Does `0 q` work? `gcdOf(0, q) = q`, so we print `0/1`.
- Is the output exactly `a/b`, with no spaces? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about zero.

## Testing / Reflection

Let's watch the code on the first sample: the gcd of each fraction, then the fraction printed.

[[visual:lowest-terms-dry-run]]

### What is the time complexity?

Euclid needs `O(log(min(p, q)))` rounds, at most about 60 here. So each fraction is `O(log 10^12)` and the time complexity is `O(t · log 10^12)` overall.

### What is the space complexity?

`O(1)` extra for the logic, plus the output text.

### Interesting observations

- `gcd(0, q) = q` is what makes zero work. The rule handles the edge case for us.
- The answer is unique, so there is nothing to choose: one fraction, one lowest form.
- `printLowest` is `void`. It does one job, printing, and leaves the maths to `gcdOf`.

### Common mistakes

- Trying divisors from `min(p, q)` down: it crashes when `p = 0` and is far too slow for big coprime numbers.
- Dividing only one side, like `7/36` for `84/36`.
- Printing `0/q` for zero instead of `0/1`.
- Using `int`, which cannot even hold `10^12`.

### Edge cases our tests check

`p = 0` with many different `q`, `q = 1`, `p = q`, fractions bigger than 1, fractions already in lowest terms, neighbour Fibonacci numbers (the slowest case for Euclid), the largest values `10^12`, and 20,000 fractions in one input.

### Interview follow-ups

- "How would you add two fractions and keep the answer in lowest terms?" Use `a/b + c/d = (a·d + c·b) / (b·d)`, then divide by the gcd.
- "What if the fraction can be negative?" Put the sign on top, and run gcd on the absolute values.

**Reflection links a new idea to an old one: a good general rule, like Euclid's, often handles the edge case on its own, and a special case we add by hand is where the bug hides.**
