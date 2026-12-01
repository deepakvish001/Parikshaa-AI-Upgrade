## Problem

**Cricket spells are written as `overs.balls`, where an over has 6 balls and the ball part is 0 to 5. Add `k` spells and print the total in the same form.**

```text
Input          Output
3              10.2
3 4
2 4
4 0
```

`3.4` is `6 · 3 + 4 = 22` balls, `2.4` is `16` and `4.0` is `24`. That is `62` balls, and `62 = 6 · 10 + 2`, so the total is `10.2`.

## Understand The Problem

Let's not jump to code. This story looks like simple adding, and that is exactly why it is easy to get wrong. The dot in `3.4` is **not** a decimal point.

> **Note:** In an interview, when a story uses a familiar notation (time, dates, overs, feet and inches), ask what one unit is made of. "How many balls in an over?" is the whole problem here.

Let's break the statement into its **key parts**:

- **Input:** `k` spells, one per line, each as two integers `o b` (the spell `o.b`).
- **Output:** one line, the total as `O.B`, where `B` is from 0 to 5.
- **Rule 1:** one over is **6 balls**, so the spell `o.b` is `6 · o + b` balls.
- **Rule 2:** the ball part of the answer is **never 6 or more**: 6 balls always become the next over.
- **Rule 3:** a total of whole overs is printed with `.0`, for example `10.0`.

Meena, Chennai and the season are decoration.

Before any logic, let's write the shape of the code:

```cpp
long long totalBalls(const vector<long long>& overs, const vector<long long>& balls) {
    // add 6 * overs[i] + balls[i] for every spell
}

string asOvers(long long total) {
    // full overs, a dot, then the balls left over
}
```

We don't know the body yet, but we know the plan has two halves: into balls, and back into overs.

### Questions about the spells

- Can the ball part of a spell be 6? **No**. It is always 0 to 5.
- Can a spell be only balls, like `0.4`? **Yes**.
- Can a spell be `0.0`? **No**. Every spell has at least 1 ball.
- How big can the total be? **About 3·10^7 balls** (10^5 spells of `50.5`). It fits in an `int`; we still use 64-bit as a safe habit.

### Questions about the output

- One line, `O.B`, with `B` from 0 to 5.
- Whole overs end in `.0`. We never print `10` without the dot.

## Coming Up With The Solution

Let's solve small examples by hand first.

```text
0.4 + 0.4   ->  1.2
```

**Why this example?** It is the trap in its smallest form. As decimals it looks like `0.8`. In balls it is `4 + 4 = 8` balls, which is 1 over and 2 balls.

```text
0.3 + 0.3   ->  1.0
```

**Why this example?** The balls make exactly one over, so the ball part becomes 0. It checks that we print `.0`.

```text
0.5 + 0.5 + 1.3 + 0.1   ->  3.2
```

**Why this example?** The ball parts add up to `14`, more than two overs. A program that carries only once, or not at all, fails here.

Let's write the hand work as a table, turning each spell into balls:

| spell | balls | total so far |
|---|---|---|
| 3.4 | 22 | 22 |
| 2.4 | 16 | 38 |
| 4.0 | 24 | 62 |

Some observations:

- Two units side by side (overs and balls) are hard to add. **One unit** (balls) is easy: plain addition.
- Turning balls back into overs is the bus rows idea from the lesson: full groups of 6 are `total / 6`, and the leftover is `total % 6`.
- The leftover of `% 6` is always 0 to 5, so rule 2 holds by itself.

### Brute force

The most direct idea copies a scorer with a pencil: keep a scoreboard `O.B` and add every ball one at a time. Each time `B` reaches 6, add 1 to `O` and set `B` back to 0.

```python
O, B = 0, 0
for _ in range(6 * o + b):
    B += 1
    if B == 6:
        O += 1
        B = 0
```

This is correct, and it is a good way to see why the carry happens. But it does one step per ball. With `10^5` spells of up to `305` balls, that is about `3·10^7` steps, slow in Python and wasteful anywhere. Division does all the carrying at once.

### Optimal

Turn everything into balls, add, and turn back once:

```python
total = 0
for i in range(len(overs)):
    total += 6 * overs[i] + balls[i]
full = total // 6
left = total % 6
```

Let's run it by hand on the first sample, from index 0:

- `i = 0`: `6 · 3 + 4 = 22`, so `total = 22`.
- `i = 1`: `6 · 2 + 4 = 16`, so `total = 38`.
- `i = 2`: `6 · 4 + 0 = 24`, so `total = 62`.
- `full = 62 // 6 = 10` and `left = 62 % 6 = 2`. The answer is `10.2`.

> **Note:** A good plan often means changing the problem into an easier one. "Add overs" is hard; "add balls" is easy. The lesson's Plan step is exactly this: find the form of the data that makes the rule simple.

A wrong turn worth seeing: a first try often adds the overs and the balls separately and then fixes the balls with one `if`: "if balls ≥ 6, add one over and subtract 6". On the second sample the balls add up to 14. One `if` moves only 6 of them into an over and leaves 8, which is still too many. **Lesson: when a carry can happen many times, use division and remainder, not a single `if`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every spell turned into `6 · o + b` balls, with 6 (not 10)? Yes.
- Is the total started at 0 and does the loop visit every box from 0 to `k - 1`? Yes.
- Does `asOvers` use `/ 6` and `% 6` on the same total? Yes.
- Is a whole number of overs printed as `X.0`? Yes, `% 6` gives 0 and we print it.

[[code-tabs]]

Notice how short this part is. The real work was in seeing that the dot is not a decimal point.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each spell turned into balls, then the total turned back into overs.

[[visual:overs-dry-run]]

### What is the time complexity?

One addition per spell and one division at the end: the time complexity is `O(k)`.

### What is the space complexity?

`O(k)` for the two arrays of the input, and `O(1)` extra.

### Interesting observations

- Overs are a **base 6** count for the balls part, like hours and minutes are a base 60 count. The same "one unit, then divide" plan works for time.
- The answer never has 6 or more balls, because `% 6` cannot give 6. The rule is kept by the maths, not by an extra check.
- The brute force (ball by ball) is still useful: it is how you test the formula on small inputs.

### Common mistakes

- Adding spells as decimals, so `0.4 + 0.4` becomes `0.8`.
- Adding the ball parts with no carry, which prints things like `1.14`.
- Carrying only once with an `if`, which fails when the spare balls reach 12 or more.
- Using 10 instead of 6 when turning overs into balls.

### Edge cases our tests check

Balls that make exactly one over; a carry that ends on a whole over; only whole overs; only single balls; one spell with nothing to add; the longest spells; 10^5 spells with many carries.

### Interview follow-ups

- "Print the bowler's economy: runs per over." Use balls again: `runs · 6 / balls`, and ask how to round.
- "Add times written as `h:mm`." The same plan with 60 in place of 6.

**Reflection links a new idea to an old one: adding overs is the bus rows table with rows of 6, after we change every spell into one unit.**
