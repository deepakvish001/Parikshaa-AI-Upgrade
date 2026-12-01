## Problem

**Two bus stops sit on a highway at km markers `x` and `y`, measured from the depot. Markers west of the depot are negative. For each ticket, print the distance between the two stops, using your own function `absDiff(x, y)`.**

```text
Input       Output
3           7
12 5        11
-4 7        0
-6 -6
```

From marker `12` to marker `5` is `7` km. From `-4` (west of the depot) to `7` (east of it) is `4 + 7 = 11` km. Two stops at the same marker are `0` km apart.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter most: "can the answer be negative?" and "how big can it get?".

Let's break the statement into its **key parts**:

- We get `t` **tickets**, one per line.
- Each ticket has **two markers**, `x` and `y`. Either one can be **negative, zero or positive**.
- For each ticket we print **one number: the distance**. A distance is **never negative**.
- The problem asks for a function `absDiff(x, y)`, and we must **write the `if` ourselves** instead of calling the library `abs`. Writing it once by hand shows exactly what `abs` does.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long absDiff(long long x, long long y) {
    // return the distance between x and y (never negative)
}
```

We don't know the body yet. But we know what goes in (two markers), what comes out (one distance), and that the order of `x` and `y` should not change the answer.

### Questions about the markers

- Can a marker be negative? **Yes**. Every stop west of the depot is negative.
- Can a marker be zero? **Yes**. That is the depot itself.
- How big can a marker be? **Between -2·10^9 and 2·10^9.** Each marker alone fits in a 32-bit `int`, which goes up to `2147483647`.
- Can `x` and `y` be equal? **Yes**. Then the distance is `0`.
- Is `x` always the smaller one? **No**. The first stop can be east or west of the second.

### Questions about the output

- Can the answer be negative? **No**. A distance of `-7` km means nothing.
- How big can it be? **Up to 4·10^9.** From `-2·10^9` to `2·10^9` is `4000000000` km. That does **not** fit in an `int`.

> **Note:** The inputs fit in an `int` but the answer does not. This is easy to miss: we check the input range, feel safe, and forget that subtracting two big numbers of opposite signs makes a bigger one.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 5   ->  7
```

**Why this example?** It is the simplest case: both stops east of the depot, and the first is the bigger one, so plain `x - y` already works.

```text
-4 7   ->  11
```

**Why this example?** The stops are on opposite sides of the depot, and the first one is the smaller. Plain `x - y` gives `-11`, so this one catches the missing sign check.

```text
-2000000000 2000000000   ->  4000000000
```

**Why this example?** This is the biggest possible distance. It is past the `int` limit, so it catches the overflow.

For our hand run we will use the first sample: `12 5`, `-4 7`, `-6 -6`. It has the easy case, the opposite-sides case and the equal case.

Some observations:

- On a number line, the distance between two points is **the bigger one minus the smaller one**.
- The order of the two stops does not matter: `absDiff(12, 5)` and `absDiff(5, 12)` are both `7`.
- `x - y` and `y - x` are the same number with opposite signs. Exactly one of them is not negative.
- If `x == y`, both are `0`, so either one is right.

### Brute force

The most direct idea is to walk like the bus does: start at the smaller marker and count km by km until you reach the bigger one.

```python
def abs_diff(x, y):
    lo = min(x, y)
    hi = max(x, y)
    steps = 0
    while lo < hi:
        lo += 1
        steps += 1
    return steps
```

This is correct. But when the stops are `4·10^9` km apart, the loop runs four billion times for one ticket. Much too slow. Subtraction does the same counting in one step.

### Optimal

Let's use the observation directly: **subtract the smaller marker from the bigger one.** One `if` decides which one is bigger:

```python
def abs_diff(x, y):
    if x > y:
        d = x - y
    else:
        d = y - x
    return d
```

When `x == y`, the `else` branch runs and gives `0`. So the equal case needs no extra code.

Let's run it by hand on the first sample, starting from ticket index 0:

- `abs_diff(12, 5)`: is `12 > 5`? Yes. `d = 12 - 5 = 7`. Print `7`.
- `abs_diff(-4, 7)`: is `-4 > 7`? No. `d = 7 - (-4) = 11`. Print `11`.
- `abs_diff(-6, -6)`: is `-6 > -6`? No. `d = -6 - (-6) = 0`. Print `0`.

The output is `7`, `11`, `0`, the same as expected.

> **Note:** In C++ and Java the type of `x` and `y` decides the type of `x - y`. If `x` and `y` are `int`, the subtraction is done in 32 bits and can overflow, even when the function returns `long long`. So the **parameters** must be 64-bit too.

A wrong turn worth seeing: the first try is often just `return x - y;`. It passes `12 5`, and many people stop there. On `-4 7` it prints `-11`. **Lesson: when a value has a meaning, like a distance, ask what range that meaning allows. A distance is never negative, so the code must make it so.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `absDiff` return a value on **every** path? Yes: `d` is set in both branches, and one `return` comes after.
- Are `x`, `y` and the result 64-bit in C++ and Java? Yes: `long long` / `long`.
- Did we avoid the library `abs`? Yes, the `if` does its job.
- Did we read all `t` tickets? The loop runs `t` times.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the sign and the size.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which branch of the `if` runs, what `absDiff` returns, and what is printed.

[[visual:bus-gap-dry-run]]

### What is the time complexity?

`absDiff` does one comparison and one subtraction, so it is `O(1)`. With `t` tickets, the time complexity is `O(t)` overall. The km-by-km walk would be `O(|x - y|)` per ticket, up to `4·10^9` steps.

### What is the space complexity?

`O(1)` extra for the logic. We keep the output text, which is `O(t)` characters.

### Interesting observations

- `absDiff` is just `abs` of a difference, and now we know what is inside `abs`: one `if`.
- A function can be **symmetric**: swapping its inputs does not change the answer. That is a quick way to test it by hand.
- The inputs fitting in an `int` does not mean the answer fits. Always check the output range on its own.

### Common mistakes

- Returning `x - y` and printing negative distances.
- Using `int`. From `-2·10^9` to `2·10^9` the result wraps around to a negative number.
- Making only the return type `long long` but keeping `int` parameters, so the subtraction overflows before it is widened.
- Fixing only the sign with `abs(x - y)` on `int` values. The subtraction inside still overflows; `abs` cannot repair a number that is already broken.

### Edge cases our tests check

Both stops at the same marker, the depot `0` as one stop, the first stop smaller and the first stop bigger, stops on opposite sides of the depot, the two ends of the highway (`4·10^9` apart), and 20,000 tickets with far-apart stops.

### Interview follow-ups

- "Find the farthest pair among three stops." Call `absDiff` three times and keep the biggest result, which is the same as the biggest marker minus the smallest one.
- "Can you write it without an `if`?" Yes: `max(x, y) - min(x, y)`. But `max` and `min` have an `if` inside them too.

**Reflection links a new idea to an old one: the `if` you learnt in stage S1 becomes a reusable tool once it lives inside a function, and `absDiff` is a tool you will call again in many problems.**
