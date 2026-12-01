## Problem

**Keep a stack of numbered plates in a vector or ArrayList. Handle `q` operations: `push x`, `pop` (print the plate taken, or `EMPTY`), `top` (print the top plate, or `EMPTY`) and `size`.**

```text
Input       Output
9           12
push 5      3
push 12     7
top         12
push 7      5
size        5
pop
pop
top
pop
```

The newest plate is always on top. So `top` shows `12`, and the pops take `7`, then `12`, then `5`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What happens on `pop` when the stack is empty?" Here the answer is "print `EMPTY`", and without that question the code crashes.

Let's break the statement into its **key parts**:

- A **stack**: plates go on and come off at the **same end**, the top.
- `push x` adds plate `x` on top. It prints nothing.
- `pop` **removes** the top plate and prints it. `top` only **looks**.
- On an **empty** stack, `pop` and `top` print `EMPTY` and change nothing.
- `size` prints how many plates there are.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void pushPlate(vector<long long>& s, long long x);
string popPlate(vector<long long>& s);
string topPlate(const vector<long long>& s);
```

`pushPlate` and `popPlate` change the stack, so they take `s` by reference. `topPlate` only reads it, so `const &` is enough.

### Questions about the operations

- How many operations? **From 1 to 5·10^4.**
- Can `pop` come before any `push`? **Yes.**
- Can two plates have the same number? **Yes**, and they are still two plates.
- How big is a plate number? **Up to 10^9**, so `long long` / `long`.

> **Note:** Which end of the list is the top? This is our choice, not the problem's. Choose the **end**: adding and removing at the end of a vector or ArrayList is `O(1)`.

### Questions about the output

- One line for each `pop`, `top` and `size`, in order. `push` prints nothing.
- There is always at least one line to print.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
push 5, push 12, top, push 7, size, pop, pop, top, pop
  ->  12 / 3 / 7 / 12 / 5 / 5
```

**Why this example?** It mixes all four operations, and the pops show the newest-first order clearly.

```text
pop, push 9, top, pop, pop, top, size   ->  EMPTY / 9 / 9 / EMPTY / EMPTY / 0
```

**Why this example?** It starts and ends with an empty stack, so it tests every `EMPTY` case and `size` of `0`.

```text
push 1, push 2, push 3, top   ->  3
```

**Why this example?** The top is the **last** plate pushed, not the first. This tiny case catches code that reads the wrong end.

We will use the first example for our hand run.

Some observations:

- Only the top plate is ever read or removed. We never need the middle.
- The newest plate leaves first: the last one in is the first one out.
- The size can grow and shrink, and we do not know how tall the stack gets, so a fixed array of a guessed size is risky.

### Brute force

A first idea: keep the top at the **front**, index 0, because "top" sounds like "first".

```python
s.insert(0, x)      # push
s.pop(0)            # pop
s[0]                # top
```

This gives the right answers. But adding or removing at index 0 **shifts every plate** by one box. With `5·10^4` operations on a tall stack, that is up to about `10^9` moves.

### Optimal

Put the top at the **end** of the list. Then every operation is `O(1)`:

| Job | C++ `vector<long long> s` | Java `ArrayList<Long> s` |
|---|---|---|
| push `x` | `s.push_back(x)` | `s.add(x)` |
| top | `s.back()` | `s.get(s.size() - 1)` |
| pop | `s.back()`, then `s.pop_back()` | `s.remove(s.size() - 1)` |
| size | `s.size()` | `s.size()` |

And the **empty check** comes before `pop` and `top`:

```cpp
string popPlate(vector<long long>& s) {
    if (s.empty()) return "EMPTY";
    long long x = s.back();
    s.pop_back();
    return to_string(x);
}
```

Let's run it by hand on the first example:

- `push 5`: `s = [5]`. `push 12`: `s = [5, 12]`.
- `top`: the last value is `12`. Print `12`.
- `push 7`: `s = [5, 12, 7]`. `size`: print `3`.
- `pop`: take `7`, `s = [5, 12]`. `pop`: take `12`, `s = [5]`.
- `top`: print `5`. `pop`: take `5`, `s = []`.

> **Note:** In C++, `back()` and `pop_back()` on an **empty** vector are undefined behaviour: the program may crash, print garbage, or silently break the size. In Java, `s.remove(s.size() - 1)` on an empty list is `s.remove(-1)`, which throws `IndexOutOfBoundsException`. Always check `empty()` first.

A wrong turn worth seeing: a common slip is `top` written as `s[0]` / `s.get(0)`. On `push 1, push 2, push 3, top` it prints `1`, the bottom plate. **Lesson: decide once which end is the top, and use that end in every function.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the top the **end** of the list everywhere? Yes.
- Do `pop` and `top` check for empty **before** reading? Yes.
- Does `pop` read the value **before** removing it? Yes.
- Is `s` passed by reference to the functions that change it? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the stack on the first sample, step by step: each push, top and pop, and the list after it.

[[visual:stack-of-plates-dry-run]]

### What is the time complexity?

Each operation is `O(1)` at the end of the list, so the time complexity is `O(q)`.

### What is the space complexity?

`O(q)` in the worst case, when every operation is a `push`.

### Interesting observations

- A vector or ArrayList **is** a stack when you only touch its end. No new tool is needed.
- `pop` returns the value **and** removes it; in C++ these are two calls, `back()` then `pop_back()`.
- The empty check is the whole difference between a correct program and a crash.

### Common mistakes

- No empty check before `pop` or `top`.
- Reading index 0 for `top`, which is the bottom plate.
- Calling `pop_back()` before `back()`, which reads the wrong plate.
- Keeping the top at the front, which is correct but slow.

### Edge cases our tests check

`pop` and `top` on a stack that was never filled, on a stack that just became empty, plates with equal numbers, only pushes and sizes, the biggest plate number, and long runs of up to `5·10^4` operations.

### Interview follow-ups

- "Can you also answer 'the smallest plate in the stack' in `O(1)`?" Keep a second stack of the smallest value so far.
- "What changes for a queue, first in first out?" Removing at the front of a vector is slow; you would keep a moving front index.

**Reflection links a new idea to an old one: a stack is just a dynamic array used at one end, with the empty check we always do before reading an index.**
