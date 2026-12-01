## Problem

**Three friends get one score each in every round of a game. Scores can be negative. For each round, print the biggest of the three scores, using a function `maxOfTwo` inside a function `maxOfThree`.**

```text
Input          Output
3              45
12 45 30       0
-5 0 -2        -7
-7 -7 -9
```

In round 1 the top score is `45`. In round 2 every score is at most `0`, so the top is `0`. In round 3 two friends share the top score `-7`, and we print it once.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the data type and the edge cases, and asking shows that you think about the input, not only the happy path.

Let's break the statement into its **key parts**:

- We get `t` **rounds**, one per line.
- Each round has **exactly three scores**: `a`, `b` and `c`.
- For each round we print **one number: the biggest score**. We print the score, not the friend's name.
- The problem asks for **two functions**: `maxOfTwo` and `maxOfThree`. This is the real lesson here. One function does one small job, and a bigger function is built from it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long maxOfTwo(long long x, long long y) {
    // return the bigger of x and y
}

long long maxOfThree(long long a, long long b, long long c) {
    // return the biggest of a, b and c, using maxOfTwo
}
```

We don't know the body yet. But we know what goes in (numbers), what comes out (one number), and who calls whom.

### Questions about the scores

- Can a score be negative? **Yes**. A fall takes points away, so `-5` is a normal score.
- Can a score be zero? **Yes**.
- How big can a score be? **Between -10^9 and 10^9.** This fits in a 32-bit `int`, but we use `long long` (C++) and `long` (Java) so the habit is safe.
- Can two scores be equal? **Yes**, and even all three.

> **Note:** "Can it be negative?" looks like a small question. Here it changes the code: if we start our answer at `0`, every round with only negative scores prints a wrong `0`.

### Questions about the output

- One line per round, in the order of the input.
- On a tie we print the score once. There is only one top score, even if two friends have it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 45 30   ->  45
```

**Why this example?** It is the simplest case: three different positive numbers, and the biggest is in the middle, so it is not just "the last one".

```text
-5 0 -2    ->  0
```

**Why this example?** It has a zero and negative numbers. It catches the mistake of starting the answer at `0` by luck: here the answer really is `0`, so we need one more example.

```text
-7 -7 -9   ->  -7
```

**Why this example?** Every score is negative, and the two biggest scores are equal. This one example checks two edge cases at the same time: negatives and a tie.

We will use the last example for our hand run. It is small, it has a tie and it has negatives.

Some observations:

- We must look at **all three** scores. The top score can be in any position.
- The order of the comparisons does not matter, only that every score is seen once.
- A tie is not a special case if we compare with `>` the right way: when `x` and `y` are equal, returning either one is correct.

### Brute force

The most direct idea: put the three scores in a list, sort it, and take the last element.

```python
def max_of_three(a, b, c):
    scores = sorted([a, b, c])
    return scores[-1]
```

This is correct, and with only three numbers it is fast. But it hides the idea we want to learn, and it does more work than needed: sorting puts all three numbers in order, while we only need the biggest one.

### Optimal

Let's think about two numbers first. The bigger of `x` and `y` is a single question: is `x > y`? If yes, `x`; if not, `y`. When they are equal, `y` is the same value as `x`, so the answer is still right.

```python
def max_of_two(x, y):
    if x > y:
        return x
    return y
```

Now three numbers. Here is the key insight: **the biggest of `a`, `b`, `c` is the bigger of (the bigger of `a` and `b`) and `c`.** In code:

```python
def max_of_three(a, b, c):
    best = max_of_two(a, b)
    best = max_of_two(best, c)
    return best
```

Let's run it by hand on `-7 -7 -9`, starting from the first call:

- `max_of_two(-7, -7)`: is `-7 > -7`? No. Return `y`, which is `-7`. So `best = -7`.
- `max_of_two(-7, -9)`: is `-7 > -9`? Yes. Return `x`, which is `-7`. So `best = -7`.
- `max_of_three` returns `-7`, and we print it.

> **Note:** Follow the call and the return. `max_of_three` stops, `max_of_two` runs, and the value it returns comes back to the exact line that called it. This "go and come back" is what a function call is.

A wrong turn worth seeing: a common first try is "if `a` is bigger than both others, return `a`; if `b` is bigger than both others, return `b`; else return `c`". With strict `>`, the round `9 9 1` breaks it: `a > b` is false and `b > a` is false, so the code returns `c = 1`. **Lesson: when you compare many values at once, think about ties. Building from `maxOfTwo` avoids the problem.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `maxOfTwo` return a value on **every** path? Yes: one `return` inside `if`, one after it.
- Do we use `long long` / `long` in C++ and Java? Yes, to keep the habit safe.
- Do we print one line per round? Yes.
- Did we read all `t` rounds? The loop runs `t` times.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each call, what comes back, and what is printed.

[[visual:three-scores-dry-run]]

### What is the time complexity?

Each round does two comparisons, so it is `O(1)` per round and the time complexity is `O(t)` overall. Reading the input is also `O(t)`.

### What is the space complexity?

`O(1)` extra for the logic. We keep the output text, which is `O(t)` characters.

### Interesting observations

- A small function like `maxOfTwo` can be **reused**. `maxOfThree` calls it twice; a `maxOfFour` would call it three times.
- Breaking the problem into functions made the tie case disappear. We never wrote a special `if` for ties.
- The brute force (sort) is fine here, but it does more work than we need. Asking "what do I really need?" is a good habit.

### Common mistakes

- Starting the answer at `0`. It fails when every score is negative.
- Forgetting to compare with `c`. The code passes many tests and fails when `c` is the top score.
- Using strict `>` in a "bigger than both" check, which fails on ties.
- Forgetting `return` in a C++ function. The program may compile and print garbage.

### Edge cases our tests check

All three scores negative, all three equal, the top score in each of the three positions, zero as the top score, the largest and smallest allowed values, and a long input of 20,000 rounds.

### Interview follow-ups

- "How would you find the biggest of `n` numbers?" Keep a running `best` and call `maxOfTwo(best, next)` for each new number.
- "Can you find the second biggest too?" Keep two variables, and think about ties again.

**Reflection links a new idea to an old one: a loop that keeps a running maximum is just `maxOfTwo` called again and again.**
