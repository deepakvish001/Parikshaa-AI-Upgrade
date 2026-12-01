## Problem

**A clock shows the time `h:m` in 24-hour form (0 ≤ h ≤ 23, 0 ≤ m ≤ 59). Print the smaller angle between the hour hand and the minute hand, in degrees, with exactly 1 decimal, like `22.5` or `90.0`.**

```text
Input:  9 45
Output: 22.5
```

This is a revision problem for the whole module, wrapped in a small piece of geometry. We need rates (degrees per hour, degrees per minute), `%` to fold a 24-hour clock onto a 12-hour face, `abs` and `min`, and a careful print. The best trick of all is to **avoid decimals completely**: we count in half-degrees, which are whole numbers.

## Understand The Problem

Let us ask the usual questions before we write code.

**Input.** One line with 2 whole numbers, `h` and `m`. The starter has already read them into `int` variables.

- Is the hour in 24-hour form? **Yes.** `h` can be 13, 20 or 23. But the clock face has only 12 hours, so 13:00 looks exactly like 1:00.
- Can `h` be 0 or 12? **Yes.** Both put the hour hand at the top of the face, the 12 mark.
- Can `m` be 0? **Yes.** Then the minute hand points straight up.

**Output.** One number with exactly 1 digit after the point. The angle is from `0.0` to `180.0`, because we always take the **smaller** of the 2 angles between the hands.

**Process.** Find where each hand points, as an angle measured clockwise from 12. Take the difference. If it is more than half a turn, use the other way round instead.

> **Note:** There are always 2 angles between the hands, and they add up to 360°. At 9:00 one way round is 270° and the other is 90°. The statement asks for the smaller one, so the answer is never more than 180°.

## Coming Up With The Solution

**First, the speeds of the hands.** A full turn is 360°.

- The **minute hand** makes a full turn in 60 minutes. So it moves 360 / 60 = 6° every minute. At `m` minutes it points at `6 × m` degrees.
- The **hour hand** makes a full turn in 12 hours. So it moves 360 / 12 = 30° every hour. That is why the hour marks on a clock are 30° apart.
- But the hour hand does not jump from mark to mark. It moves slowly all through the hour. In 60 minutes it moves 30°, so in one minute it moves 30 / 60 = 0.5°. At `h:m` it points at `30 × (h % 12) + 0.5 × m` degrees.

The `h % 12` turns 24-hour time into the 12-hour face: 13 becomes 1, 20 becomes 8, 12 becomes 0, and 0 stays 0.

Now let us test these speeds on the times everybody knows.

**Example 1:** `3 0` → `90.0`

Why this example? At 3:00 the hands form a right angle, which everyone has seen. Check: the hour hand is at 30 × 3 + 0 = 90°, the minute hand at 6 × 0 = 0°. The gap is 90°. The formula agrees with what we already know, so the speeds are right.

**Example 2:** `6 0` → `180.0`

Why this example? At 6:00 the hands point in opposite directions. The hour hand is at 180°, the minute hand at 0°, the gap is 180°. Both ways round are 180°, so this is the largest answer there can be. It checks that the "smaller angle" step does not break when both angles are equal.

**Example 3:** `9 45` → `22.5`

Why this example? It is the first sample, and it is the classic trap. Many people say "at 9:45 both hands point at the 9, so the angle is 0". But the hour hand has moved for 45 minutes: 45 × 0.5 = 22.5° past the 9. So it is at 30 × 9 + 22.5 = 292.5°, and the minute hand is at 6 × 45 = 270°. The gap is 22.5°. Ignoring the hour hand's own movement gives 0.0, which is wrong.

**Example 4:** `12 30` → `165.0`

Why this example? `12 % 12 = 0`, so the hour hand starts from the top and has moved 30 × 0.5 = 15°. The minute hand is at 6 × 30 = 180°. The gap is 165°. It checks that 12 is folded to 0, and it shows again that the hour hand is not exactly on a mark at half past.

**And the second sample:** `20 10` → `175.0`. Fold 20 to 8. The hour hand is at 30 × 8 + 5 = 245°, the minute hand at 60°. The gap one way is 185°, more than half a turn, so the smaller angle is 360 − 185 = 175°. Without `% 12` the hour hand would be at 30 × 20 + 5 = 605°, more than a full turn, and the gap would be nonsense.

**Observations.**

- The gap is `|30 × (h % 12) + 0.5 × m − 6 × m| = |30 × (h % 12) − 5.5 × m|`.
- The smaller angle is `min(gap, 360 − gap)`.
- The 0.5 in the hour speed is the only reason decimals appear at all. And because of it, every answer is a whole number or a whole number and a half. Nothing else can happen.

That last point is the key to an exact solution. If every answer is a multiple of 0.5, then **twice** every answer is a whole number. So let us measure every angle in **half-degrees**: one full turn is 720 half-degrees.

- The minute hand moves 12 half-degrees a minute: `minute2 = 12 × m`.
- The hour hand moves 60 half-degrees an hour and 1 half-degree a minute: `hour2 = 60 × (h % 12) + m`.
- The gap is `x = |hour2 − minute2| = |60 × (h % 12) − 11 × m|`.
- The smaller angle is `angle2 = min(x, 720 − x)`, from 0 to 360 half-degrees.

To print it in degrees with 1 decimal: the whole part is `angle2 / 2`, and the decimal is `.0` when `angle2` is even and `.5` when it is odd. Since `angle2 % 2` is 0 or 1, the decimal digit is simply `angle2 % 2 × 5`.

For 9:45: x = |540 − 495| = 45, angle2 = min(45, 675) = 45. Then 45 / 2 = 22 and 45 % 2 × 5 = 5, so we print `22.5`.

**Check all 4 examples in half-degrees.** Before trusting the new units, run every example through them. If one row disagrees with the degrees we found earlier, the formula is wrong somewhere.

| Time | hour2 | minute2 | x | angle2 | Printed |
|---|---|---|---|---|---|
| 3:00 | 180 | 0 | 180 | 180 | 90.0 |
| 6:00 | 360 | 0 | 360 | 360 | 180.0 |
| 9:45 | 585 | 540 | 45 | 45 | 22.5 |
| 12:30 | 30 | 360 | 330 | 330 | 165.0 |

Every row matches. Notice 12:30: hour2 is only 30, because `12 % 12 = 0` and the hand has moved 30 half-degrees in 30 minutes.

**Keep the units the same.** Once you move to half-degrees, every number in the formula must be in half-degrees too. The full turn is 720, not 360, so the other way round is `720 − x`. Mixing the 2 units, as in `min(x, 360 − x)`, is a quiet bug: for 6:00 it gives min(360, 0) = 0, and the program prints 0.0 for hands that point in opposite directions.

> **Note:** Why not just use a `double`? It would work, but it brings 3 risks we do not need. Each language prints a double differently: C++ `cout` shows `90` and Java `println` shows `90.0`, so you must remember a fixed format of 1 decimal. A value like 22.5 is a rounding tie at whole degrees, and languages round ties differently. And if a later version asked for 0.1° steps, values like 0.1 cannot be stored exactly. Half-degrees in `int` are exact, print the same in every language, and need no format at all.

**How big are the numbers?** `60 × 11 = 660` is the largest hour value, `11 × 59 = 649` the largest minute value. Everything stays below 720, so `int` is plenty. There is no overflow to worry about in this problem; the danger here is in the logic, not the size.

### Brute force

Move the hands, one minute at a time, from 0:00 to the given time. Both start at the top. Each minute, the minute hand moves 12 half-degrees and the hour hand 1, and each wraps back at 720:

```text
hourHand ← 0, minuteHand ← 0
REPEAT h × 60 + m times:
    hourHand   ← (hourHand + 1) % 720
    minuteHand ← (minuteHand + 12) % 720
gap ← |hourHand − minuteHand|
IF gap > 360 THEN gap ← 720 − gap
PRINT gap / 2, then ".5" if gap is odd, else ".0"
```

This is very literal: it is a clock in code. It never needs `h % 12`, because the wrap at 720 does the same job: after 12 hours the hour hand is back at 0. That makes it a good independent check of our formula. It uses a loop and an `if`, from the next module, and at most 1439 steps, so we keep it only as a checker.

### Optimal

```text
READ h, m
hour2   ← 60 × (h % 12) + m
minute2 ← 12 × m
x       ← |hour2 − minute2|
angle2  ← min(x, 720 − x)
PRINT angle2 / 2, ".", angle2 % 2 × 5
```

In C there is no `min` for `int`, and `if` comes later. A neat whole-number trick gives the smaller of 2 values: `min(x, y) = (x + y − |x − y|) / 2`. For x = 45, y = 675: (720 − 630) / 2 = 45. The C reference uses it.

**A wrong turn: forgetting `h % 12`.** For 20:10 the hour value becomes 60 × 20 + 10 = 1210 half-degrees, more than a full turn. The gap is then 1090, and `720 − 1090` is negative, so `min` picks a negative angle. The program prints `-185.0`. Even when the result is not negative, a value past a full turn is meaningless.

**Another wrong turn: not taking the smaller angle.** Printing `x / 2` directly gives the gap one way round only. At 9:00 that is 270.0 instead of 90.0, and at 20:10 it is 185.0 instead of 175.0. The answer must never be more than 180.0.

**A third wrong turn: a hand that jumps.** Writing the hour hand as `30 × (h % 12)`, without the `+ 0.5 × m`, treats it like a hand that sits on the mark all hour. At 9:45 it prints 0.0 instead of 22.5, and at 12:30 it prints 180.0 instead of 165.0.

## Writing The Solution

Check these before you submit:

- Do I fold the hour with `h % 12` before using it?
- Does my hour hand include the minutes: `60 × (h % 12) + m` half-degrees?
- Is the minute hand `12 × m` half-degrees?
- Do I take `min(x, 720 − x)`, so the answer is at most 180.0?
- Do I print the whole part, a dot, and exactly one digit, 0 or 5?
- Does `9 45` print `22.5`, `20 10` print `175.0`, and `6 0` print `180.0`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `9 45`.

[[visual:clock-angle-dry-run]]

| Step | h | m | hour2 | minute2 | x | angle2 |
|---|---|---|---|---|---|---|
| read | 9 | 45 | – | – | – | – |
| hour | 9 | 45 | 585 | – | – | – |
| minute | 9 | 45 | 585 | 540 | – | – |
| gap | 9 | 45 | 585 | 540 | 45 | – |
| smaller | 9 | 45 | 585 | 540 | 45 | 45 |

Then `22.5` is printed: 45 / 2 = 22 and 45 % 2 × 5 = 5. In degrees, the hour hand was at 292.5° and the minute hand at 270°, which matches 585 and 540 half-degrees.

Try `20 10` by hand in the same table: hour2 = 60 × 8 + 10 = 490, minute2 = 120, x = 370, angle2 = min(370, 350) = 350, printed as `175.0`.

**How the tests are built.** The hidden tests aim at each trap in turn. Many times are from 13:00 to 23:59, so a missing `h % 12` fails. Many have a one-way gap above 180°, so a missing "smaller angle" fails. Many have an odd `m`, so the answer ends in `.5` and a jumping hour hand or a wrong decimal digit shows. And the corners, 0:00, 6:00, 12:00 and 23:59, check the smallest and largest answers.

**What is the time complexity?** O(1): a few multiplications, one `abs`, one `min` and one print, for any time. The brute force is O(h × 60 + m), at most 1439 steps.

**What is the space complexity?** O(1): a few `int` boxes.

**Interesting observations.**

- The hands overlap 11 times in 12 hours, not 12 times. In half-degrees, the gap changes by 11 every minute, and it needs 720 to make a full lap, so a lap takes 720 / 11 minutes, about 65.45. That is why there is no overlap exactly at 9:45 or at any "nice" time after 12:00.
- The answer can be any multiple of 0.5 from 0.0 to 180.0, but not every one actually appears, because `m` is a whole number of minutes.
- Morning and evening give the same picture: `h` and `h + 12` always print the same answer. That is a free test: `9 45` and `21 45` must match.

**Common mistakes.**

- No `h % 12`, which breaks every time from 13:00 to 23:59.
- No "smaller angle", which prints values above 180.
- A jumping hour hand, which loses the 0.5° per minute.
- Using a double and printing it without a fixed format, so `90.0` comes out as `90`.
- Printing the decimal with `angle2 % 2` alone, which shows `.1` instead of `.5`.

> **Note:** When every answer is a multiple of some small step, like 0.5 here or 0.01 for money, scale everything by the step and work in whole numbers. Multiply first, compute exactly, and turn it back into a decimal only in the print.

**Related problems.** `water-tank-fill-time` also turns minutes into hours and minutes, with a ceil. `time-zone-convert` folds hours around a clock with `%`, just like `h % 12` here.

**Interview follow-up.** At what exact moments after 12:00 do the hands overlap? Set the gap to 0: `60H + t = 12t` for `t` minutes after hour `H`, so `t = 60H / 11`. For H = 1 that is 5.4545… minutes past 1. Another follow-up: what if the clock also has a second hand and the input has seconds? Count in units of 1/120 degree: one second moves the minute hand 0.1° and the hour hand 1/120°, so in those units every hand moves a whole number of steps per second, and the same `abs` and `min` plan works.

**Fold the hour with `% 12`, move both hands in half-degrees, take `min(x, 720 − x)`, and print `angle2 / 2` with `.0` or `.5`: exact angles with no decimals in the maths.**
