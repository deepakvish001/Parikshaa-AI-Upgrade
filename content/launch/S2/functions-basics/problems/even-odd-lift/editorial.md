## Problem

**A tower has floors far above the ground and basements far below it, and basements are negative numbers. One lift stops only at even floors, the other only at odd floors. For each floor, print `EVEN` or `ODD`, using a function `isEven(n)` that returns a bool.**

```text
Input   Output
4       ODD
7       ODD
-3      EVEN
0       EVEN
12
```

Floor `7` is odd. Floor `-3` is the third basement, and it is odd too. The ground floor `0` is even, and so is floor `12`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "can the number be negative?", decides whether your code is right or wrong.

Let's break the statement into its **key parts**:

- We get `t` **floors**, one per line.
- Each floor is **one integer**. It can be **negative, zero or positive**.
- For each floor we print **one word**: `EVEN` or `ODD`, in capital letters.
- The problem asks for a function `isEven(n)` that **returns a bool**. It does not print anything. `main` gets the answer back and decides which word to print.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isEven(long long n) {
    // return true if n is even, false if n is odd
}
```

We don't know the body yet. But we know what goes in (one number) and what comes out (`true` or `false`). A function that answers a yes/no question and returns a bool is called a **predicate**. Its name usually starts with `is`.

### Questions about the floors

- Can a floor be negative? **Yes**. Every basement is negative.
- Can a floor be zero? **Yes**. That is the ground floor.
- How big can a floor be? **Between -10^9 and 10^9.** This fits in a 32-bit `int`. We still use `long long` (C++) and `long` (Java), so the habit stays safe.
- How many floors? **Up to 5·10^4.** One line each.

> **Note:** "Can it be negative?" looks like a small question. Here it changes the code. In C++, Java, C and JavaScript, `-3 % 2` is `-1`, not `1`. Python gives `1`. So the same idea can pass in Python and fail in C++.

### Questions about the output

- One word per line, in the same order as the floors.
- Is there always an answer? **Yes**. Every integer is either even or odd, never both and never neither. That includes `0`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12   ->  EVEN
```

**Why this example?** It is the simplest case: a positive number that splits into two equal halves, `6` and `6`.

```text
0    ->  EVEN
```

**Why this example?** Zero is the one many people get wrong. Some think zero is "neither". But `0 = 2 × 0`, with nothing left over, so zero is even.

```text
-3   ->  ODD
```

**Why this example?** This is the trap. `-3 = 2 × (-2) + 1`, so it is odd. But in C++ the remainder `-3 % 2` comes out as `-1`, and code that looks for `1` misses it.

For our hand run we will use the first sample: `7`, `-3`, `0`, `12`. It has an odd positive floor, a negative odd floor, zero and an even floor, so it covers every kind.

Some observations:

- **Even means: divide by 2, and nothing is left over.** So we need only the remainder by 2, not the full division.
- The minus sign does not change evenness. `n` and `-n` are both even or both odd.
- A remainder of `0` looks the same for positive and negative numbers. A remainder for an odd number can be `1` or `-1`, depending on the sign and the language.

### Brute force

The most direct idea is the rule we learnt in school: **look at the last digit**. If it is `0`, `2`, `4`, `6` or `8`, the number is even. To get the last digit we drop the minus sign first and take `% 10`.

```python
def is_even(n):
    last = abs(n) % 10
    return last == 0 or last == 2 or last == 4 or last == 6 or last == 8
```

This is correct, and it is fast. But it does five checks to answer a question that needs one. An even more direct idea, "keep taking away 2 until you reach 0 or 1", is also correct, but for floor `10^9` it loops half a billion times. Much too slow.

### Optimal

Let's use the definition itself. A number is even when its remainder by 2 is `0`:

```python
def is_even(n):
    return n % 2 == 0
```

The comparison `n % 2 == 0` is already `true` or `false`, so we return it directly. No `if` is needed.

Let's run it by hand on the first sample, starting from floor index 0:

- `is_even(7)`: `7 % 2 = 1`, which is not `0`. Return `False`. Print `ODD`.
- `is_even(-3)`: in Python `-3 % 2 = 1`; in C++ it is `-1`. Either way it is not `0`. Return `False`. Print `ODD`.
- `is_even(0)`: `0 % 2 = 0`. Return `True`. Print `EVEN`.
- `is_even(12)`: `12 % 2 = 0`. Return `True`. Print `EVEN`.

The output is `ODD`, `ODD`, `EVEN`, `EVEN`, the same as expected.

> **Note:** `isEven` returns a bool and never prints. `main` turns `true` into `EVEN`. Because of this split, the same `isEven` can be used later in a hundred other programs that need a yes/no answer, not a word.

A wrong turn worth seeing: a very common first try is "if `n % 2 == 1`, it is odd, else it is even". It works on `7`. On `-3` the C++ remainder is `-1`, the check `-1 == 1` is false, and the code prints `EVEN` for an odd floor. The same thing happens with `n % 2 != 1`. **Lesson: when you test a remainder, compare it with `0`. Zero is the only remainder that does not depend on the sign.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isEven` return a value on **every** path? Yes: one line, one `return`.
- Do we compare with `0` and not with `1`? Yes.
- Does `main` print exactly `EVEN` or `ODD`, in capital letters? Yes.
- Did we read all `t` floors? The loop runs `t` times.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each call to `isEven`, what comes back, and what is printed.

[[visual:even-odd-dry-run]]

### What is the time complexity?

Each call does one `%` and one comparison, so `isEven` is `O(1)`. With `t` floors, the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra for the logic. We keep the output text, which is `O(t)` characters.

### Interesting observations

- A function can return a **bool**, not only a number. The caller then uses it in an `if` or a `? :`.
- Testing a remainder against `0` is safe for every sign. Testing it against `1` is not.
- Python and C++ give different remainders for negative numbers. Code that passes in one language is not proof for the other.

### Common mistakes

- Writing `n % 2 == 1` for odd. It fails on negative odd floors in C++, Java, C and JavaScript.
- Treating `0` as "not even". Zero is even.
- Printing inside `isEven` and also in `main`, so every word comes out twice.
- Printing `Even` or `even`. The judge wants `EVEN` exactly.

### Edge cases our tests check

Negative odd floors (many of them), the ground floor `0`, floors `1` and `-1`, every floor next to its own negative, the largest and smallest allowed floors, and a long input of 50,000 floors.

### Interview follow-ups

- "Can you check evenness without `%`?" Yes: `n & 1` looks at the last bit. It is `0` for even numbers, also for negative ones in two's complement.
- "Write `isDivisible(n, k)`." It returns `n % k == 0`, and the same rule holds: compare with `0`.

**Reflection links a new idea to an old one: the `%` you learnt for digits and clocks becomes a yes/no question once you put it inside a function that returns a bool.**
