## Problem

**A snail starts at the bottom of a well `h` metres deep. Every day it climbs `u` metres, and every night it slips `d` metres, with `d < u`. It is out the moment it reaches `h` during a day. Print the number of the day on which it gets out.**

```text
Input:  10 4 2
Output: 4
```

This is a loop problem in which the final program has no loop at all. The story is a loop: day, night, day, night. A loop that acts it out is easy to write and easy to trust. But the well can be 10^18 metres deep, and then the loop would run for years. So we do what this chapter teaches: we trace the loop by hand on small cases, we watch the numbers in the trace table, and we turn the pattern into a formula. On the way we meet the most famous off-by-one trap of this kind of problem: the last day is not like the other days.

## Understand The Problem

**Input.** 3 whole numbers on one line: `h`, `u` and `d`. The starter has already read them, as 64-bit integers.

- Where does the snail start? **At height 0**, the very bottom, at the start of day 1.
- What happens first, the climb or the slip? **The climb.** Day 1 is a climb, then night 1 is a slip, then day 2 is a climb, and so on.
- When is it out? **The moment a day's climb takes it to `h` or higher.** Reaching exactly `h` is enough.
- Does it slip on the night after it gets out? **No.** Once it is out, the story is over.
- Can `d` be 0? **Yes.** Then there is no slip at all, and the snail simply climbs `u` a day.
- Can `u` be bigger than `h`? **Yes.** Then it is out on day 1, before any night.
- Can the snail fail to get out? **No.** Because `d < u`, each day and night together gain at least 1 metre.

**Output.** 1 whole number: the day number. Day numbers start at 1.

**Size.** `h` can be 10^18. If the snail gains only 1 metre per day and night, the answer is close to 10^18. That is far beyond 2^31 - 1, which is about 2.1 × 10^9, so the answer needs `long long` in C and C++, `long` in Java, and `BigInt` in JavaScript.

> **Note:** Read the story in the order it happens: climb, check, slip. The check sits between the climb and the slip. Most wrong answers to this problem come from putting the check in the wrong place, or from forgetting that it exists on the last day.

## Coming Up With The Solution

Let us start with the loop, because the loop is the story, and we can trust it. Then we trace it and look for a pattern.

```text
height ← 0, day ← 0
REPEAT:
    day ← day + 1
    height ← height + u            (the climb)
    IF height >= h: the snail is out, stop
    height ← height - d            (the slip)
PRINT day
```

**Example 1:** `10 4 2` → `4`

Here is the trace table. Each row is one day.

| Day | Morning | After the climb | Out? | After the slip |
|---|---|---|---|---|
| 1 | 0 | 4 | no | 2 |
| 2 | 2 | 6 | no | 4 |
| 3 | 4 | 8 | no | 6 |
| 4 | 6 | 10 | yes | none |

Why this example? It is the first sample, and it shows the trap clearly. The snail gains 2 metres per day and night. A quick thought says "10 metres at 2 a day is 5 days". But on day 4 it starts at 6, climbs 4 and touches 10. It never needs day 5. The last day gives a full 4 metres, not 2.

**Example 2:** `100 30 10` → `5`

| Day | Morning | After the climb | Out? | After the slip |
|---|---|---|---|---|
| 1 | 0 | 30 | no | 20 |
| 2 | 20 | 50 | no | 40 |
| 3 | 40 | 70 | no | 60 |
| 4 | 60 | 90 | no | 80 |
| 5 | 80 | 110 | yes | none |

Why this example? Here the climb goes past `h`: 110 is more than 100. That is still "out". It also shows rounding up: the snail needs to start a day at 70 or more, and the mornings are 0, 20, 40, 60, 80. The first morning at 70 or more is 80, the morning of day 5.

**Example 3:** `5 5 4` → `1`

Why this example? The climb `u` equals `h`. The snail reaches 5 on day 1 and is out before the first night. There is no slip at all. Any formula that divides `h` by the daily gain gives 5 / 1 = 5 days, which is very wrong.

**Example 4:** `13 4 2` → `6`

Why this example? It sits 1 metre above a case that comes out exactly. For `12 4 2` the mornings are 0, 2, 4, 6, 8, and on day 5 the snail climbs from 8 to 12: out on day 5. For `13 4 2` it reaches only 12 on day 5, slips to 10, and gets out on day 6. A formula that rounds down gives 5 here. Small changes in the input like this one are where off-by-one bugs hide.

**Observations from the tables.**

- The morning height goes up by the same amount every day: `u - d`. On the morning of day `k` the snail is at `(k - 1) × (u - d)`.
- The snail is out on day `k` if the morning height plus the climb reaches `h`: `(k - 1) × (u - d) + u >= h`.
- Move `u` to the other side: `(k - 1) × (u - d) >= h - u`. So the snail needs the morning height to be at least `h - u`.
- The number of full days and nights before the last day is `k - 1`. It is the smallest whole number with `(k - 1) × (u - d) >= h - u`. That is `ceil((h - u) / (u - d))`.
- So the answer is `k = 1 + ceil((h - u) / (u - d))`, when `u < h`. When `u >= h`, the answer is simply 1.

Check it on the examples. For `10 4 2`: 1 + ceil(6 / 2) = 1 + 3 = 4. For `100 30 10`: 1 + ceil(70 / 20) = 1 + 4 = 5. For `13 4 2`: 1 + ceil(9 / 2) = 1 + 5 = 6. All match the tables.

> **Note:** Think of the last day as its own piece. All days but the last are "full" days that end with a slip, and they gain `u - d` each. The last day is a "half" day with no slip, and it gains `u`. Count the full days first, then add 1 for the last day.

**Another way to see it.** Imagine a chalk line on the wall of the well at height `h - u`. Once the snail starts a day on or above that line, the next climb takes it out. So the real question is: how many full days and nights does it take to reach the line? The line is `h - u` metres up, and each full day and night gains `u - d`. That is a plain "how many steps cover this distance" question, like how many 2-metre steps cover 6 metres. The answer is 3, and the snail climbs out on the next day, day 4.

**Rounding up with whole numbers.** `ceil(a / b)` means "divide and round up". With whole numbers and `b > 0`, you can write it as `(a + b - 1) / b`, using normal integer division. Try it: `(6 + 2 - 1) / 2` = 7 / 2 = 3, and `(70 + 20 - 1) / 20` = 89 / 20 = 4. Adding `b - 1` pushes any leftover part over the next whole number, but it never pushes an exact multiple over. Do not use floating-point `ceil` here. A `double` has about 15 to 16 correct digits, and `h` can have 19 digits, so the result can be off by 1.

**Can it overflow?** The biggest value we build is `h - u + (u - d) - 1`, which is less than `h + u`, so less than 10^18 + 10^9. A signed 64-bit integer holds up to about 9.2 × 10^18. It fits easily.

### Brute force

The brute force is the loop from the start of this section: act out every day and night.

```text
height ← 0, day ← 0
out ← false
WHILE NOT out:
    day ← day + 1
    height ← height + u
    IF height >= h: out ← true
    ELSE: height ← height - d
PRINT day
```

It is correct for every input, and it is the best way to check the formula on small wells. But it does 1 round per day. For `h` = 10^18 and a gain of 1 metre per day and night, that is about 10^18 rounds. A computer does roughly 10^9 simple rounds per second, so this would take about 10^9 seconds, more than 30 years. The judge stops it after 1 or 2 seconds with Time Limit Exceeded.

### Optimal

Use the formula from the observations. It does a fixed number of steps, whatever the size of `h`.

```text
READ h, u, d
IF u >= h:
    days ← 1
ELSE:
    rest ← h - u
    step ← u - d
    more ← (rest + step - 1) div step
    days ← 1 + more
PRINT days
```

**A wrong turn: `ceil(h / (u - d))`.** This is the first idea most people have: "the snail gains `u - d` per day, so divide the depth by the gain". It treats every day as a full day that ends with a slip, the last one too. On the last day the snail does not slip, so it gains a full `u`, not `u - d`. For `10 4 2` this gives ceil(10 / 2) = 5, but the table shows day 4. For `5 5 4` it gives 5, but the answer is 1. Sometimes it is right by luck, like `100 30 10`, where both give 5. That is why one sample is not enough.

**Another wrong turn: rounding down.** `1 + (h - u) / (u - d)` with plain integer division rounds down. If the snail needs 3.5 full days to reach `h - u`, it really needs 4: a part of a day does not lift it the last part of the way. For `100 30 10` the plain division gives 1 + 3 = 4, but the table shows day 5.

**A third wrong turn: an `int` answer.** You may read `h` as `long long` and still store the answer in an `int`. For `3000000000 1000 999` the answer is 2999999001, which is more than 2^31 - 1. The `int` keeps only part of it, and a strange number is printed. Every variable that holds a depth or a day count must be 64-bit.

> **Note:** Before trusting a formula, compare it with the loop on many small inputs. The brute is slow but honest. If they ever disagree, trace that input by hand in a table, and the wrong one shows itself.

## Writing The Solution

Check these before you submit:

- Is the `u >= h` case handled first, with the answer 1?
- Is the gain per full day `u - d`, not `u`?
- Do you subtract the last climb first, so that you divide `h - u`, not `h`?
- Is the division rounded up, with `(rest + step - 1) / step`?
- Do you add 1 for the last day?
- Are `h`, the answer and every middle value 64-bit (`long long`, `long`, `BigInt`)?
- Is there no `double` and no floating-point `ceil` anywhere?

[[code-tabs]]

The Python tab needs nothing special, because Python whole numbers have no size limit. The JavaScript tab reads the 3 values as `BigInt`. A normal JavaScript number is exact only up to 2^53 - 1, about 9 × 10^15, and `h` can be 10^18. With `BigInt`, the division `/` drops the fraction, just like integer division in C, so the same `(rest + step - 1) / step` trick works. Write `1n` for the number 1 as a `BigInt`.

## Testing / Reflection

Let us dry-run the formula on the first sample, `10 4 2`.

[[visual:snail-formula-dry-run]]

| Step | Value | Meaning |
|---|---|---|
| `u >= h`? | 4 >= 10: no | day 1 is not enough |
| `rest` | 10 - 4 = 6 | the morning height needed for the last day |
| `step` | 4 - 2 = 2 | the gain of one full day and night |
| `more` | (6 + 2 - 1) / 2 = 3 | full days to reach 6 |
| `days` | 1 + 3 = 4 | the full days plus the last day |

The formula gives 4, the same as the day-by-day table in Example 1. The mornings there were 0, 2, 4 and 6: it took 3 full days to reach 6, and day 4 was the last day.

**How to test it yourself.** Run the brute and the formula side by side on every well depth from 1 to 30, for a few pairs like `u` = 4, `d` = 2 and `u` = 7, `d` = 0. That is only a few hundred small runs, and the brute is instant on them. If the 2 programs agree on all of them, including the depths where `h - u` is an exact multiple of `u - d` and the depths just above, you can trust the formula on 10^18 too.

**What is the time complexity?** O(1): a comparison, 2 subtractions, a division and an addition, whatever the size of `h`. The brute is O(answer), and the answer can be close to 10^18.

**What is the space complexity?** O(1): a few 64-bit numbers.

**Interesting observations.**

- The formula `(rest + step - 1) / step` is the same rounding-up trick used to count buses or boxes: if 45 people fit in a bus, 100 people need `(100 + 45 - 1) / 45` = 3 buses.
- When `d` is 0, the formula becomes `1 + ceil((h - u) / u)`, which is the same as `ceil(h / u)`. With no slip there is no trap, and the simple idea is right.
- The answer only changes at certain depths. For `u` = 4 and `d` = 2, wells of depth 9 and 10 both take 4 days, and 11 and 12 both take 5 days. Each new day adds `u - d` metres of reach.
- Tracing 3 or 4 rows of a table was enough to see the pattern. You did not need algebra first. The table gave you the formula, and the formula only wrote down what the table showed.

**Common mistakes.**

- Dividing `h` by `u - d` and forgetting that the last day has no slip.
- Rounding down instead of up.
- Forgetting the `u >= h` case. Then `h - u` is 0 or less, and the formula can give a wrong number, even one below 1. Handle it first and the formula never sees it.
- Using an `int` for the answer, or for `h`.
- Using `Math.ceil` or a `double`, which can lose the last digits of a 19-digit number.
- Keeping the day-by-day loop and hoping it is fast enough.

> **Note:** When a loop is too slow, do not throw it away. Keep it as the brute, use it to check your formula on small inputs, and only then trust the formula on big ones.

**Related problems.** `fix-the-average-loop` asks you to trace a loop that runs 1 round too few and to fix the exact line. `bus-peak-load` also needs the right order inside each round: there, people get off before others get on, and the order changes the answer.

**Interview follow-up.** Suppose the snail gets tired: each day it climbs 1 metre less than the day before. Now the gain is not the same every day, so the simple formula breaks. Ask: does the snail still always get out? What if its climb drops below `d`? For a case like this you go back to the trace table, look for a new pattern, and maybe write a loop again, this time a loop that is fast because the number of days is small.

**Trace a few days in a table, treat the last day as its own piece, round up with `(a + b - 1) / b`, and keep every value in 64 bits.**
