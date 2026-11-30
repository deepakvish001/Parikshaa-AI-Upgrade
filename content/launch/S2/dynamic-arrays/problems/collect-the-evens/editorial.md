## Problem

**We get `n` scores, some of them negative. Write a function that returns a new list with only the even scores, in their order. Print the size of that list and the list.**

```text
Input                Output
6                    3
14 -7 0 9 -20 33     14 0 -20
```

`14`, `0` and `-20` are even. `-7`, `9` and `33` are odd and stay out. The even scores keep the order of the throws.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can a value be negative?" sounds small, but here it decides whether the most common even/odd test is right or wrong.

Let's break the statement into its **key parts**:

- We get `n` **scores**, one list.
- We keep **only the even ones**, in the **same order**.
- The function returns a **new list**. It does **not change** `v`.
- We print **two lines**: the size of the new list, then the list.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<long long> collectEvens(const vector<long long>& v) {
    // return a NEW list with the even values of v
}
```

The `const &` says two things: no copy of `v` is made, and the function promises not to change it. We don't know the body yet, but we know the answer is a list whose size we learn only at the end.

### Questions about the scores

- Can a score be negative? **Yes.**
- Can a score be zero? **Yes**, and zero is **even**.
- How many scores? **From 1 to 10^5.**
- How big? **Between -10^9 and 10^9**, so `long long` in C++ and `long` in Java.
- Can scores repeat? **Yes**, and every copy is kept.

> **Note:** Is `-4` even? Yes: `-4 = 2 × (-2)`, nothing left over. Is `-7` even? No. Even and odd work the same way for negative numbers. Only the `%` sign is tricky, as we will see.

### Questions about the output

- How many even scores can there be? **From 0 to `n`.**
- With 0 even scores, line 1 is `0` and line 2 is **empty**.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
14 -7 0 9 -20 33   ->  3 / 14 0 -20
```

**Why this example?** It has both signs, a zero, and odd values between the even ones. It is small enough to run by hand.

```text
3 -5 7 -1   ->  0 / (empty line)
```

**Why this example?** No value is even, so the answer is the empty list. It also has negative odd values, which are the trap.

```text
2 4 6 8 10   ->  5 / 2 4 6 8 10
```

**Why this example?** Every value is even, so the new list is a full copy. It checks that we do not skip anything by mistake.

We will use the first example for our hand run.

Some observations:

- We must look at **every** score once. An even score can be anywhere.
- The size of the answer is **not known** until the end, so a growing list fits.
- Order is easy: if we walk from box 0 upward and add at the end, the order is kept for free.

### Brute force

A first idea that avoids `%` completely: look at the last digit. A number is even when its last digit is 0, 2, 4, 6 or 8, whatever its sign.

```python
picked = [t for t in words if t[-1] in "02468"]
```

This is correct, and it even dodges the negative trap. But it works on text, not on numbers, and it does not practise the real skill: a function that builds and returns a list.

### Optimal

Let's build the list inside the function. Start with an **empty** list, walk through `v`, and `push_back` / `add` each even value:

```cpp
vector<long long> evens;
for (int i = 0; i < (int)v.size(); i++) {
    long long x = v[i];
    if (x % 2 != 0) continue;
    evens.push_back(x);
}
return evens;
```

The test is **`x % 2 != 0` means odd**. It is safe for every sign, because an odd number leaves `1` or `-1`, and both are "not 0".

Let's run it by hand on `14 -7 0 9 -20 33`, starting from box 0:

- `i = 0`: `x = 14`, `14 % 2 = 0`, even. `evens = [14]`.
- `i = 1`: `x = -7`, odd, skip.
- `i = 2`: `x = 0`, even. `evens = [14, 0]`.
- `i = 3`: `x = 9`, odd, skip.
- `i = 4`: `x = -20`, even. `evens = [14, 0, -20]`.
- `i = 5`: `x = 33`, odd, skip. The loop ends and we return a list of size `3`.

> **Note:** In C++ and Java, `%` keeps the sign of the left number: `-7 % 2` is `-1`. In Python, `-7 % 2` is `1`. So `x % 2 == 1` works for odd values in Python but **fails** for negative odd values in C++ and Java.

A wrong turn worth seeing: a common first try is "skip when `x % 2 == 1`". On `-7` in C++, `-7 % 2 == -1`, so `-7` is **not** skipped and ends up in `evens`. **Lesson: compare a remainder with 0, not with 1, when the value can be negative.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the function return a **new** list and leave `v` alone? Yes.
- Is the even test safe for negative values? Yes: `x % 2 != 0` means odd.
- Is zero kept? Yes: `0 % 2` is `0`.
- Is the empty answer safe? Yes: the list stays empty and line 2 is empty.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the function on the first sample, step by step: each score, skipped or added.

[[visual:collect-evens-dry-run]]

### What is the time complexity?

One pass over `n` scores, with `O(1)` work for each, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra in the worst case, when every score is even and the new list is as long as `v`.

### Interesting observations

- Returning a list is cleaner than filling a fixed array and returning a count: the list carries its own size.
- Passing `v` as `const &` in C++ avoids a copy of up to 10^5 values and promises that `v` is not changed.
- The order came for free: walk forward, add at the end.

### Common mistakes

- `x % 2 == 1` as the odd test in C++ or Java. Negative odd values slip through.
- Swapping the test and returning the odd values.
- Changing `v` itself (removing the odd values from it) when the task asks for a new list.
- Forgetting that `0` is even.

### Edge cases our tests check

No even score, every score even, every score negative and odd, zeros, a run across zero, repeats, the biggest and smallest values, and long inputs of up to 10^5 scores.

### Interview follow-ups

- "Can you also return the odd ones in one pass?" Yes: two lists, and each value goes into exactly one of them.
- "What if you may not use extra memory?" Move the even values to the front of `v` and shrink it: that changes `v`, so say so first.

**Reflection links a new idea to an old one: filtering into a list is the counting loop we already know, with `push_back` in place of `count++`.**
