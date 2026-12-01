## Problem

**An exam centre has `h` halls of `s` seats each, filled hall by hall with roll numbers `1, 2, ..., h · s`. For each asked roll number, print its hall and its seat, both counted from 1.**

```text
Input              Output
3 40               1 1
5                  1 40
1 40 41 75 120     2 1
                   2 35
                   3 40
```

Roll 40 is the **last** seat of hall 1, and roll 41 is the **first** seat of hall 2. Getting these two right is the whole problem.

## Understand The Problem

Let's not jump to code. This story mixes two ways of counting: people count from 1, and division likes to count from 0. That mix is where the bugs live.

> **Note:** In an interview, try the border values aloud before writing a formula: "roll 40 is hall 1, seat 40; roll 41 is hall 2, seat 1". If your formula disagrees with those two lines, you know before you run anything.

Let's break the statement into its **key parts**:

- **Input:** `h` and `s`, then `q`, then `q` roll numbers on one line.
- **Output:** `q` lines, each `hall seat`.
- **Rule 1:** seats are filled **hall by hall**: rolls `1..s` in hall 1, rolls `s+1..2s` in hall 2, and so on.
- **Rule 2:** both the hall and the seat **start at 1**. It is important: there is no hall 0 and no seat 0.
- **Rule 3 (from the constraints):** `h · s` can be `10^10`, so a roll number may not fit in an `int`.

Lucknow and the help desk are decoration. Notice that `h` is not even needed for the formula: it only tells us how big a roll number can be.

Before any logic, let's write the shape of the code:

```cpp
long long hallOf(long long roll, long long s) {
    // which hall, counted from 1
}

long long seatOf(long long roll, long long s) {
    // which seat inside that hall, counted from 1
}
```

We don't know the body yet, but we know each function gets one roll number and the hall size, and returns one number.

### Questions about the roll numbers

- Can a roll number be 1? **Yes**. It is hall 1, seat 1.
- Can it be exactly `s`, `2s`, ...? **Yes**. These are the last seats of each hall, the dangerous values.
- How big can it be? **Up to 10^10.** That is more than `2147483647`, so we use `long long` / `long`.
- Can the same roll be asked twice? **Yes**. We answer every time.

### Questions about the output

- One line per question, in the order asked.
- Two numbers per line, hall first, both from 1.

## Coming Up With The Solution

The lesson's best habit: **solve small examples by hand first.** Take `s = 40`.

```text
roll 1     ->  1 1
```

**Why this example?** It is the simplest case: the very first student. Any formula must give hall 1, seat 1 here.

```text
roll 40    ->  1 40
```

**Why this example?** It is the last seat of a hall, the value that breaks most first tries. The answer is still hall 1.

```text
roll 75    ->  2 35
```

**Why this example?** It is a normal student in the middle of a later hall, so it checks both numbers at once: 40 students fill hall 1, and 35 more bring us to seat 35 of hall 2.

Let's make a table for `s = 40`, writing also how many students sit **before** each one:

| roll | before it | hall | seat |
|---|---|---|---|
| 1 | 0 | 1 | 1 |
| 40 | 39 | 1 | 40 |
| 41 | 40 | 2 | 1 |
| 75 | 74 | 2 | 35 |

Look at the "before it" column. `before / 40` gives `0, 0, 1, 1`, which is the hall minus 1. `before % 40` gives `0, 39, 0, 34`, which is the seat minus 1. The pattern came from the table, not from a guess.

Some observations:

- Counting the students **before** a roll turns the 1-based roll into a 0-based count: `before = roll - 1`.
- With a 0-based count, division and remainder work cleanly: full halls are `before / s`, the rest is `before % s`.
- At the end we add 1 to both, to go back to the 1-based numbers people use.

### Brute force

The most direct idea copies the usher: start at hall 1, and while the roll number is bigger than a full hall, walk past that hall and take `s` students away.

```python
left = roll
hall = 1
while left > s:
    left -= s
    hall += 1
```

When the loop stops, `hall` is the hall and `left` is the seat. This is correct, and it handles the border well: for roll 40, `40 > 40` is false, so it stays in hall 1, seat 40. But a question can need up to `10^5` steps, and there are `2·10^4` questions: about `2·10^9` steps. Too slow. Division does the same walk in one step.

### Optimal

```python
before = roll - 1
hall = before // s + 1
seat = before % s + 1
```

Let's run it by hand on roll 75 with `s = 40`, from the first line:

- `before = 75 - 1 = 74`.
- `hall = 74 // 40 + 1 = 1 + 1 = 2`.
- `seat = 74 % 40 + 1 = 34 + 1 = 35`.

And on the dangerous one, roll 40: `before = 39`, `hall = 39 // 40 + 1 = 1`, `seat = 39 % 40 + 1 = 40`. Both right.

> **Note:** "Shift to 0-based, divide, shift back" is a pattern you will use again and again: rows and columns of a grid, pages of a list, berths in a coach. Remember it as **minus 1, divide, plus 1**.

A wrong turn worth seeing: a first try often writes `hall = roll / s + 1` and `seat = roll % s + 1`, skipping the shift. On roll 75 it gives seat `75 % 40 + 1 = 36`, one too many, and on roll 40 it gives `40 / 40 + 1 = 2` and `40 % 40 + 1 = 1`: hall 2, seat 1. Some people then patch the seat ("if it is 0, make it `s`") but forget the hall. **Lesson: do not patch the border; shift the count so there is no border to patch.**

## Writing The Solution

If the examples and the formula are done, this part is easy. Some sanity checks before we write:

- Is `1` subtracted from the roll **before** dividing? Yes.
- Is `1` added back to **both** the hall and the seat? Yes.
- Is the roll number read into a 64-bit type? Yes.
- Is every question answered, in order? The loop runs `q` times.

[[code-tabs]]

Notice how short this part is. The real work was in the table.

## Testing / Reflection

Let's watch the code on the first sample, one roll number at a time: the students before it, the full halls, and the seat.

[[visual:exam-hall-dry-run]]

### What is the time complexity?

Each question is one division and one remainder: `O(1)` per question, so the time complexity is `O(q)` overall.

### What is the space complexity?

`O(q)` for the array of roll numbers and the output.

### Interesting observations

- The value `h` never appears in the formula. A good habit is to notice which inputs change the answer and which only set the limits.
- Rolls `s, 2s, 3s, ...` are the only ones where the wrong formula fails. Random tests might miss them, so our tests aim at them on purpose.
- The brute force and the formula agree on every roll; the brute force is a good checker on small halls.

### Common mistakes

- Forgetting the `- 1` shift, so the last student of a hall jumps to the next hall.
- Patching seat 0 to `s` but leaving the hall one too big.
- Printing 0-based numbers (hall 0, seat 0).
- Reading the roll number as `int`, which fails above `2147483647`.

### Edge cases our tests check

One seat per hall; a single hall; the last and the first seat of each hall; the same roll asked twice; rolls just around the `int` limit; the first and the last student of the biggest centre.

### Interview follow-ups

- "Now give the roll number for a hall and a seat." The reverse: `(hall - 1) · s + seat`.
- "Each hall has a different number of seats." Then the formula no longer works; you need running totals of the seats, which is a later chapter.

**Reflection links a new idea to an old one: finding a hall and a seat is the bus rows idea again, after we turn the roll number into "students before me".**
