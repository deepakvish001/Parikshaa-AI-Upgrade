## Problem

**For each pair `m n` with `m ≤ 3`, print `A(m, n)`, where `A(0, n) = n + 1`, `A(m, 0) = A(m − 1, 1)` and `A(m, n) = A(m − 1, A(m, n − 1))`. Write it as a recursive function that follows the three rules exactly.**

```text
Input    Output
2        4
1 2      5
0 4
```

`A(0, 4) = 4 + 1 = 5` comes straight from rule 1. `A(1, 2)` takes a few calls, and we will follow every one of them below.

This problem looks tiny: three rules and two numbers. It hides two real questions about recursion. **Why do the calls stop at all**, when the second number can jump up? And **how much work and how many frames** does one answer cost? We answer both before we trust our code.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With a strange recursive definition, the most important questions are not about the input format. They are "does it end?", "how deep does it go?" and "how many calls does it make?".

Let's break the statement into its **key parts**:

- We get `t` **pairs** `m n`, and print **one answer per pair**.
- There are **three rules**, and for any pair exactly one of them applies:
  - `m = 0`: rule 1, the answer is `n + 1`. This is the **only base case**.
  - `m ≥ 1` and `n = 0`: rule 2, go to `A(m − 1, 1)`.
  - `m ≥ 1` and `n ≥ 1`: rule 3, first find `A(m, n − 1)`, then use that value as the second number of `A(m − 1, ...)`.
- `m` is **at most 3**, and every answer is **at most 4000**.
- The function must be **recursive** and follow the rules exactly. We are not asked for a clever formula; we will still find formulas, but only to check our code.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int ackermann(int m, int n) {
    // rule 1: m == 0
    // rule 2: n == 0
    // rule 3: an inner call, then an outer call
}
```

We don't know every line yet. But we know it takes two numbers, returns one, and calls itself, sometimes twice.

### Questions about the input

- Can `m` be 0? **Yes**. Then the answer is just `n + 1`.
- Can `n` be 0? **Yes**. Then rule 2 applies (unless `m = 0`).
- How big is `m`? **At most 3.** For `m = 4` the answers explode: `A(4, 1)` is 65533 and `A(4, 2)` has 19729 digits.
- How big is `n`? It depends on `m`. The promise is `A(m, n) ≤ 4000`, so for `m = 3` we have `n ≤ 8`, for `m = 2` we have `n ≤ 1998`, and for `m = 1` we have `n ≤ 3998`.
- How many pairs? **Up to 1000**, and all answers of a test add up to at most 6000.

### Questions about the output

- One number per line. The answer is always at least 1, because `A(0, 0) = 1` is the smallest value.
- Does it fit in `int`? **Yes**: at most 4000.

### Questions about the recursion

- Does it always end? **Yes**, and we will prove it below. It is not obvious.
- How deep does the stack go? **About as deep as the answer**: at most about 4000 frames here, which every language handles.
- How many calls? For `m = 2` and `m = 3` it is about `A²/2` calls, where `A` is the answer. For an answer of 4000, that is about 8 million calls. This is why the sum of the answers is limited.

> **Note:** The constraints of a recursion problem are often about depth and calls, not about input size. "`A(m, n) ≤ 4000`" looks like a promise about the output, but it is really a promise that the stack and the running time stay small.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
A(0, 4)  =  5
```

**Why this example?** It is the base case. Any call with `m = 0` answers at once. Every other call must eventually reach a call like this.

```text
A(1, 0)  =  A(0, 1)  =  2
```

**Why this example?** It uses rule 2 once and then lands on the base case. It shows that `n = 0` is not a base case: it only moves to a smaller `m`.

```text
A(1, 2)  =  A(0, A(1, 1))
         =  A(0, A(0, A(1, 0)))
         =  A(0, A(0, A(0, 1)))
         =  A(0, A(0, 2))
         =  A(0, 3)
         =  4
```

**Why this example?** It uses all three rules and has a call inside a call inside a call. It is small enough to write out completely, so we will use it for the hand run and the call stack.

```text
A(2, 1)  =  A(1, A(2, 0))  =  A(1, A(1, 1))  =  A(1, 3)  =  5
```

**Why this example?** Here the second number **grows**: we start at `n = 1` and soon need `A(1, 3)`. This is the example that worries Rohan.

Some observations:

- For any `(m, n)` exactly one rule applies, so the function is well defined: there is never a choice to make.
- Rule 3 makes **two** calls: the inner one `A(m, n − 1)` and the outer one `A(m − 1, inner)`. The outer one can only start after the inner one returns, because it needs its value.
- In the inner call `m` stays the same and `n` drops by 1. In the outer call `m` drops by 1, but `n` can become much bigger.
- The only call that does not call anything is `m = 0`.

### Brute force

The most direct idea is to do what we did on paper for `A(1, 2)`: keep rewriting the expression until only a number is left. On paper we wrote things like `A(0, A(0, A(1, 0)))`. Look at its shape: it is a list of first numbers that are still waiting, `0, 0, 1`, and one current second number `0`.

So we can keep a list `pending` of the waiting first numbers and one number `n`:

```python
pending = [m]
while pending:
    m = pending.pop()
    if m == 0:
        n = n + 1                      # rule 1
    elif n == 0:
        pending.append(m - 1)          # rule 2
        n = 1
    else:
        pending.append(m - 1)          # rule 3: the outer call waits
        pending.append(m)              # the inner call goes first
        n = n - 1
```

When the list is empty, `n` is the answer. This is correct, and it is exactly the paper method. It does the same amount of work as the recursion, one step per call. But it is harder to read and to get right: the list is doing by hand what the call stack does for free. That is the real lesson of this brute force: **the call stack is a list of waiting work, and recursion lets the computer keep that list for you.**

### Optimal

Let's write the rules as they are and use the **leap of faith**. Suppose `ackermann` already works for every "smaller" pair (we will say exactly what smaller means in a moment). Then:

- **Base case (rule 1):** `m == 0`. Return `n + 1`.
- **Rule 2:** `n == 0`. Return `ackermann(m − 1, 1)`.
- **Rule 3:** `inner = ackermann(m, n − 1)`, then return `ackermann(m − 1, inner)`.

```python
def ackermann(m, n):
    if m == 0:
        return n + 1
    if n == 0:
        return ackermann(m - 1, 1)
    inner = ackermann(m, n - 1)
    return ackermann(m - 1, inner)
```

Let's run it by hand on `A(1, 2)` and draw the call stack. Each line is one frame; deeper frames are indented:

```text
A(1, 2)  rule 3: needs inner A(1, 1)
  A(1, 1)  rule 3: needs inner A(1, 0)
    A(1, 0)  rule 2: needs A(0, 1)
      A(0, 1)  base case, returns 2
    A(1, 0)  returns 2
  A(1, 1)  inner = 2, now needs A(0, 2)
    A(0, 2)  base case, returns 3
  A(1, 1)  returns 3
A(1, 2)  inner = 3, now needs A(0, 3)
  A(0, 3)  base case, returns 4
A(1, 2)  returns 4
```

Notice how a frame works in **two phases** in rule 3. First it waits for the inner call. When the inner value comes back, it starts a second call, the outer one, and waits again. The frame of `A(1, 2)` is on the stack the whole time.

> **Note:** The deepest point here is 4 frames: `A(1, 2)`, `A(1, 1)`, `A(1, 0)`, `A(0, 1)`. In general the depth grows with the answer, not with `m` and `n` themselves.

#### Why does it end?

This is Rohan's worry, and it deserves a real answer, not "it worked on my examples".

For simple recursions we checked one thing: **some number gets smaller every call**. Here no single number does. In the outer call `m` gets smaller but `n` can grow, and in the inner call `n` gets smaller but `m` stays.

The trick is to compare **pairs** the way a dictionary compares words: first by `m`, and only if `m` is equal, by `n`. In this **dictionary order**, `(1, 999)` is smaller than `(2, 0)`, because its first number is smaller, no matter how big the second one is. Now check every call:

- Rule 2: `(m, 0)` calls `(m − 1, 1)`. The first number drops. **Smaller.**
- Rule 3, inner: `(m, n)` calls `(m, n − 1)`. Same first number, second drops. **Smaller.**
- Rule 3, outer: `(m, n)` calls `(m − 1, anything)`. First number drops. **Smaller.**

So every call is on a pair that is smaller in dictionary order. Can we go down for ever? Think of `m` as floors of a building and `n` as steps on a floor. On one floor you can only walk down a finite number of steps, because `n` never goes below 0. When you take the stairs to a lower floor, you may land on any step, even a very high one, but there are only `m` floors below you. So after a finite number of moves you are on floor 0, and floor 0 is the base case.

**Every chain of calls must end, so the recursion ends.** It can take a very long time (for `m = 4` the time is astronomical), but it ends. Sir is right.

> **Note:** "Some number gets smaller" is the simple version of the stopping check. The general version is "**the input gets smaller in an order that cannot go down for ever**". Dictionary order on pairs of non-negative numbers is such an order.

#### Closed forms, as a check

Let's find what `A(m, n)` is for `m = 0, 1, 2, 3`. We do not use these in the code; they let us check the code's answers.

- **`m = 0`:** `A(0, n) = n + 1`. That is the rule itself.
- **`m = 1`:** `A(1, 0) = A(0, 1) = 2`, and `A(1, n) = A(0, A(1, n − 1)) = A(1, n − 1) + 1`. Start at 2 and add 1, `n` times: **`A(1, n) = n + 2`**.
- **`m = 2`:** `A(2, 0) = A(1, 1) = 3`, and `A(2, n) = A(1, A(2, n − 1)) = A(2, n − 1) + 2`. Start at 3 and add 2, `n` times: **`A(2, n) = 2n + 3`**.
- **`m = 3`:** `A(3, 0) = A(2, 1) = 5`, and `A(3, n) = A(2, A(3, n − 1)) = 2 · A(3, n − 1) + 3`. Write `B(n) = A(3, n) + 3`: then `B(0) = 8` and `B(n) = 2 · B(n − 1)`, so `B(n) = 2^(n + 3)` and **`A(3, n) = 2^(n + 3) − 3`**.

Check: `A(1, 2) = 4` ✓, `A(2, 1) = 5` ✓, `A(2, 3) = 9`, `A(3, 3) = 64 − 3 = 61`. Each level of `m` turns the previous level's "add" into a repeat: `m = 1` adds, `m = 2` adds twice as fast, `m = 3` doubles. That is why `m = 4` explodes.

The forms also explain the limits. `A ≤ 4000` gives `n ≤ 3999` for `m = 0`, `n ≤ 3998` for `m = 1`, `n ≤ 1998` for `m = 2`, and `n ≤ 8` for `m = 3` (`2^11 − 3 = 2045`, while `2^12 − 3 = 4093` is too big).

#### How deep, and how many calls?

The stack depth for `A(m, n)` is about `A(m, n) + m` frames: for `A(1, 3998)` and `A(2, 1998)` it is 4000, and for `A(3, 8)` it is 2047. So it stays far below the 5000 that Java and JavaScript handle safely.

The number of calls is bigger. For `m = 1` it is `2n + 2`. For `m = 2`, each step of `n` calls `A(1, x)` once with `x` up to the answer, so the total is about `2n²`: for `n = 1998` that is about 8 million calls. For `m = 3, n = 8` it is about 2.8 million. A computer does that in well under a second in C++ or Java, and in about half a second in Python. That is why the test keeps the sum of all answers at most 6000.

#### Wrong turns worth seeing

**1. A rule copied wrong.** Rule 2 written as `A(m, 0) = A(m − 1, 0)`:

```python
if n == 0:
    return ackermann(m - 1, 0)
```

It still ends, but `A(1, 0)` becomes `A(0, 0) = 1` instead of 2, and everything built on it is too small. **Lesson: with a definition like this, copy each rule character by character, and check the smallest cases by hand.**

**2. A rule "simplified".** Rule 3 written as `A(m, n) = A(m − 1, n − 1)`, because the nested call looks scary. It ends quickly and is completely wrong: `A(1, 1)` gives `A(0, 0) = 1` instead of 3. The inner call is the whole point of the function.

**3. A rule forgotten.** Without rule 2, the call `A(1, 0)` uses rule 3 and calls `A(1, −1)`, then `A(1, −2)`, and so on. `n` only goes down, `m` never changes, and no base case is ever reached: a stack overflow. **Lesson: every case of the input must be covered by some rule, and in this function `n = 0` is its own case.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `m == 0` checked **first**? Yes. `A(0, 0)` must use rule 1, not rule 2.
- Does rule 2 call `(m − 1, 1)`, with a **1**? Yes.
- Does rule 3 make the **inner** call first and pass its value to the **outer** call? Yes.
- Is every call on a smaller pair in dictionary order? Yes, checked above.
- Is the depth safe? At most about 4000 frames.
- Does `int` suffice? Yes, every value is at most 4000.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: proving it ends and knowing how much it costs.

## Testing / Reflection

Let's watch the code on the first sample, step by step: base cases, the `n = 0` rule, and each rule-3 frame doing its inner call and then its outer call.

[[visual:ackermann-dry-run]]

### What is the time complexity?

The time is the number of calls, which here is about `A²/2` for `m = 2` and `m = 3`, where `A` is the answer, and about `2A` for `m = 1`. With every `A ≤ 4000` and the answers adding up to at most 6000, the total is at most about 10 million calls per test. The time complexity is `O(A²)` per pair; no simple bound in `m` and `n` alone captures it, because the function grows so fast.

### What is the space complexity?

The stack depth is about `A + m` frames, so the space is `O(A)`, at most about 4000 frames.

### Interesting observations

- A recursion can end even when no single argument shrinks. What shrinks is the **pair**, in dictionary order.
- Depth and number of calls are different things. Here the depth is about 4000 but the calls are about 8 million. A deep recursion crashes; a busy one is only slow.
- The closed forms come from the recursion itself: each one uses the level below. This is the leap of faith used for maths instead of code.
- The brute force with a list is the call stack made visible. Every time you see a "list of waiting work", think of recursion, and the other way round.

### Common mistakes

- Checking `n == 0` before `m == 0`: `A(0, 0)` then goes to rule 2 and calls `A(−1, 1)`.
- `A(m − 1, 0)` instead of `A(m − 1, 1)` in rule 2.
- Replacing the nested call with `A(m − 1, n − 1)`.
- Forgetting rule 2 entirely: `n` goes negative for ever.
- Testing with `m = 4`. Even `A(4, 1)` needs billions of calls.

### Edge cases our tests check

`m = 0` with `n = 0` and with `n = 3999`, `n = 0` for every `m`, the largest allowed `n` for each `m` (`3999`, `3998`, `1998`, `8`), the answers 4000 and 2045, many small pairs at once, and tests built so that each of the three wrong rules gives a wrong answer or never ends.

### Interview follow-ups

- "Why does this recursion end?" The pair `(m, n)` gets smaller in dictionary order at every call, and that order has no endless way down.
- "Find `A(2, n)` for `n = 10^9`." Do not recurse: use the closed form `2n + 3`, which we derived from the rules.
- "Can you make it faster without changing the answers?" Store the answers already found, so a repeated pair is not computed again. You will learn that idea in a later chapter.

**Reflection links a new idea to an old one: the stopping check "the input gets smaller" from the lesson still holds here; we only had to say what "smaller" means for a pair.**
