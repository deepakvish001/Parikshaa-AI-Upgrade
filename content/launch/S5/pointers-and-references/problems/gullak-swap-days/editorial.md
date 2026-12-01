## Problem

**Two amounts `a` (Aman) and `b` (Bina) change over `m` days: `S` exchanges them, `A x` adds to `a`, `B x` adds to `b`. Print the final `a` and `b`, using a swap helper that really changes the caller's variables.**

```text
Input        Output
2            126 50
100 50 5     40 0
A 20
S
B 5
S
A 1
0 30 2
S
A 10
```

Test 1: `a` becomes 120, the swap gives `a = 50, b = 120`, then `b = 125`, the swap gives `a = 125, b = 50`, then `a = 126`. Test 2: the swap gives `a = 30, b = 0`, then `a = 40`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the real question is not about money at all: "when my helper changes its parameters, does the caller see it?"

Let's break the statement into its **key parts**:

- We keep **two numbers**: the money in the gullak Aman holds and in the one Bina holds.
- `S` **exchanges** the two numbers.
- `A x` and `B x` **add** to one of them.
- The swap must be done by a **helper function**, and the helper must change the **caller's** variables.
- Totals can pass `2^31 - 1`.

Before any logic, let's write the shape of the helper we will fill in:

```cpp
void swapGullaks(long long& a, long long& b) {
    // after this call, the caller's a holds the old b, and the caller's b holds the old a
}
```

We don't know every line yet, but we already know the most important part: the `&` in the parameter list.

### Questions about the input

- Can a gullak start empty? **Yes**, `a` or `b` can be 0.
- Can a deposit be 0? **No**, `x ≥ 1`.
- How many days in total? **Up to 50000** over all tests.
- How big can an amount get? **About `5 · 10^13`.**

### Questions about the output

- What do we print? **Two numbers per test**: Aman's gullak first, then Bina's.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 0, b = 30, days: S, A 10   ->  40 0
```

**Why this example?** It is the smallest case where the swap matters: after `S`, Aman holds 30, so his 10 rupees go on top of 30.

```text
a = 100, b = 50, days: A 20, S, B 5, S, A 1   ->  126 50
```

**Why this example?** Two swaps with deposits in between. If the swap silently does nothing, the answer becomes `121 55`.

```text
a = b = 1000000000, days: A 1000000000, A 1000000000, S, B 1000000000   ->  1000000000 4000000000
```

**Why this example?** The numbers pass `2147483647`. An `int` gullak gives a wrong, often negative, amount.

Some observations:

- Each day is one tiny step. The whole problem is a loop over days.
- The only hard line is the swap, and it is hard only because of **how parameters are passed**.

### Brute force

The most literal model uses objects. Make two `Gullak` objects. Aman and Bina each hold a **reference** to one of them. An `S` day exchanges the two references, and a deposit goes into the object the person holds:

```python
aman, bina = Gullak(a), Gullak(b)
# S day:
aman, bina = bina, aman
# A x day:
aman.money += x
```

This is exactly the story: the gullaks move between hands. It is correct, and it is our `brute.py`.

### Optimal

We do not need objects; two numbers are enough. The swap needs three steps with a temporary, because `a = b` destroys the old `a`:

```cpp
void swapGullaks(long long& a, long long& b) {
    long long temp = a;
    a = b;
    b = temp;
}
```

Now the key point. `long long& a` makes `a` a **second name** for the caller's variable, so the three lines change the caller's own money. Without the `&`, the function gets copies, swaps the copies, and the copies die when it returns. Each language says this differently:

- **C** has no references, so pass addresses: `swap_gullaks(&a, &b)` and write through them with `*a`.
- **Java** passes every argument by value. A method that gets two `long` values can never swap its caller's variables. So keep both amounts in one holder object, `long[] g`. The method gets a copy of the **reference** to the same array, and `g[0]` and `g[1]` are the caller's numbers.
- **Python and JavaScript** cannot write to the caller's names either. Return the pair and let the caller assign it: `a, b = swap_gullaks(a, b)`.

Let's run it by hand on test 1 of the first sample, from the first day:

```text
start      a = 100   b = 50
A 20       a = 120   b = 50
S          a = 50    b = 120    swapGullaks(a, b)
B 5        a = 50    b = 125
S          a = 125   b = 50     swapGullaks(a, b)
A 1        a = 126   b = 50
```

> **Note:** A swap is the smallest program that shows the difference between "changing a copy" and "changing the original". That is the same difference as moving a pointer parameter versus changing the node it points to.

A wrong turn worth seeing: the swap without a temporary.

```cpp
a = b;
b = a;
```

After the first line both hold the old `b`; the second line copies it back. On test 1 this gives `a = 50, b = 50` on the first `S` day. **Lesson: a swap needs a place to keep one value while the other moves.**

The second wrong turn is the Java helper `swapGullaks(long a, long b)`. It compiles, runs, swaps its own copies, and changes nothing. **Lesson: in Java, to change the caller's data, change an object the caller can also see, or return the new values.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the helper change the caller's variables (`&`, pointers, a holder, or a returned pair)? Yes.
- Does it use a temporary? Yes.
- Are the amounts 64-bit? Yes. JavaScript numbers are exact up to `2^53`, which is enough.
- Does `A` always go to the first number and `B` to the second? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every `S` day exchanges `a` and `b` through the helper, and every deposit adds to one side.

[[visual:gullak-dry-run]]

### What is the time complexity?

Each day is `O(1)`, so the time complexity is `O(sum of m)`, about 50000 steps.

### What is the space complexity?

`O(1)` beyond reading the input: two numbers and one temporary.

### Interesting observations

- C++ also has `std::swap(a, b)`, which does exactly this. Write your own once to see why it needs references.
- A swap of pointers (`Node*& p, Node*& q`) is the same idea one level up, and you will use it in list problems.
- Java's "holder" trick is common in recursion too: pass a one-element array to collect a result.

### Common mistakes

- Swap by value: every `S` day is lost.
- No temporary: both sides get the same amount.
- Python helper that swaps local names and returns nothing.
- `int` amounts: overflow after three big deposits.

### Edge cases our tests check

Tests with only `S` days, an even and an odd number of swaps, empty gullaks, deposits of `10^9` that pass `2^31`, very different starting amounts, and 10000 tests in one input.

### Interview follow-ups

- "Swap without a temporary." `a = a + b; b = a - b; a = a - b;` works but can overflow; XOR works for integers but fails when both names are the same variable.
- "Why can't Java swap two `Integer` objects in a method?" The method swaps its copies of the references; the caller's references stay put.

**Reflection: whenever a function must change something for its caller, ask what it really received: the thing itself, its address, or a copy.**
