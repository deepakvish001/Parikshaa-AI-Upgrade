## Problem

**A bus goes round 26 stops named `a` to `z`, only forward, and after `z` it comes back to `a`. For each trip from stop `a` to stop `b`, we must print how many stops it moves forward, a number from 0 to 25. We write this inside a function `forwardDistance(a, b)`.**

```text
Input      Output
3          0
a a        4
y c        25
b a
```

Staying at `a` is 0 stops. From `y` the bus goes `z`, `a`, `b`, `c`: 4 stops. From `b` to `a` it must go all the way round: 25 stops.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Which direction?" is the key question here. The forward distance from `b` to `a` is 25, not 1.

Let's break the statement into its **key parts**:

- The stops sit on a **circle**: after `z` comes `a`.
- The bus goes **only forward**. We never count backward.
- We get `t` **trips**, each a pair of **lowercase letters**.
- For each trip we print **one number from 0 to 25**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int forwardDistance(char a, char b) {
    // stops forward from a to b, going round after 'z'
}
```

We don't know the formula yet. But we know what goes in (two characters), what comes out (a small number), and that the answer can never be negative.

### Questions about the trips

- How many trips? **Up to 10^5.**
- Can `a` and `b` be the same stop? **Yes**. Then the answer is `0`.
- Can `b` come before `a` in the alphabet? **Yes**. Then the bus goes round.

### Questions about the letters

- Can they be capitals? **No**. Only `a` to `z`.
- What is the position of a letter? **`c − 'a'`**, from 0 to 25.

> **Note:** Before using a formula, try it on the case that breaks it. Here that is "`b` before `a`", where a plain subtraction gives a negative number.

### Questions about the output

- `t` lines, one number each, always between `0` and `25`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
c h   ->  5
```

**Why this example?** It is the easiest case: `h` comes after `c`, and the answer is just the difference of their positions, `7 − 2 = 5`.

```text
z a   ->  1
```

**Why this example?** The bus crosses the end of the alphabet. Plain subtraction gives `0 − 25 = −25`, and taking the size of the gap gives `25`. Both are wrong.

```text
c h, x b, m m, a z, z a, k e   ->  5, 4, 0, 25, 1, 20
```

**Why this example?** It mixes trips forward without wrapping, trips that go round, a trip that stays put, and both ends of the alphabet. We will use it for our hand run.

Some observations:

- If `b` comes after `a`, the answer is `pb − pa`, where `pa = a − 'a'` and `pb = b − 'a'`.
- If `b` comes before `a`, `pb − pa` is negative. Going round once adds 26 stops, so the answer is `pb − pa + 26`.
- `pb − pa` is always between `−25` and `25`. So `pb − pa + 26` is always between `1` and `51`, never negative.

### Brute force

The most direct idea: ride the bus. Start at `a` and move one stop at a time, turning `z` into `a`, and count the steps until we reach `b`.

```python
stop = a
steps = 0
while stop != b:
    stop = "a" if stop == "z" else chr(ord(stop) + 1)
    steps += 1
```

This is correct, and the answer is never more than 25. But for 10^5 trips that can be 2.5 million steps, and the loop hides a simple formula. Let's find the formula.

### Optimal

We combine the two cases into one line with the lesson's `% 26` wrap:

1. `pa = a − 'a'`, `pb = b − 'a'`.
2. `dist = (pb − pa + 26) % 26`.

The `+ 26` makes the number positive. The `% 26` then removes a full circle when the number is 26 or more, which happens exactly when `b` was not before `a`.

Let's run it by hand on the six trips, starting from index 0:

- `c h`: `pa = 2`, `pb = 7`, `(7 − 2 + 26) % 26 = 31 % 26 = 5`.
- `x b`: `pa = 23`, `pb = 1`, `(1 − 23 + 26) % 26 = 4 % 26 = 4`. That is `y`, `z`, `a`, `b`.
- `m m`: `(12 − 12 + 26) % 26 = 26 % 26 = 0`.
- `a z`: `(25 − 0 + 26) % 26 = 51 % 26 = 25`.
- `z a`: `(0 − 25 + 26) % 26 = 1`.
- `k e`: `(4 − 10 + 26) % 26 = 20`.

The answers are `5 4 0 25 1 20`, as expected.

A wrong turn worth seeing: some people write `(pa − pb + 26) % 26`, with the two positions swapped. It looks the same and gives the right answer for `m m`. But for `c h` it gives `21`: that is the distance going **backward** from `c` to `h`. Others write `abs(pb − pa)`, which is the size of the gap with no direction, and gives `25` for `z a`. **Lesson: on a circle, direction matters. Subtract start from end, `pb − pa`, then add 26 and take `% 26`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we subtract `'a'` from both letters? Yes.
- Is it `pb − pa` (end minus start)? Yes.
- Do we add 26 before the `%`, so the number is never negative? Yes.
- Is the answer between `0` and `25`? Yes, because of `% 26`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, one trip at a time: the two positions and the distance.

[[visual:alphabet-distance-dry-run]]

### What is the time complexity?

Each trip is a few arithmetic steps, so the time complexity is `O(1)` per trip and `O(t)` in total.

### What is the space complexity?

`O(1)` extra, apart from the output.

### Interesting observations

- In C++ and Java, `%` on a negative number gives a negative result (`−22 % 26` is `−22`). Adding 26 first avoids that. Python's `%` is never negative, but the `+ 26` does no harm.
- The forward distance from `a` to `b` plus the forward distance from `b` to `a` is always 26, unless `a == b`.
- This problem is the reverse of shifting a letter by `k`: there we knew `a` and `k` and found `b`; here we know `a` and `b` and find `k`.

### Common mistakes

- `pb − pa` with no wrap, which prints negative numbers.
- Swapping the order to `pa − pb`, which gives the backward distance.
- Using `abs(pb − pa)`, which forgets the direction.
- Forgetting the `+ 26` in C++ or Java, so `%` still returns a negative number.

### Edge cases our tests check

The same stop, neighbours both ways, `a z` and `z a`, half a circle both ways (13), every stop to `a`, every one of the 676 pairs, and 10^5 trips.

### Interview follow-ups

- "Print the shortest distance in either direction." Take `d = (pb − pa + 26) % 26` and print the smaller of `d` and `26 − d`.
- "The bus has 12 stops numbered 0 to 11." The same formula with 12 instead of 26.

**Reflection links a new idea to an old one: distance on a circle is subtraction followed by the same `+ 26` and `% 26` wrap that keeps a remainder in range.**
