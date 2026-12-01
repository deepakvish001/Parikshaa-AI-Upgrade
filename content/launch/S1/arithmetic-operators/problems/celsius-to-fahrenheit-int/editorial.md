## Problem

**A thermometer shows `C` degrees Celsius (−50 ≤ C ≤ 100, always a multiple of 5). Print the same temperature in Fahrenheit, `F = C × 9 / 5 + 32`, as a whole number.**

```text
Input:  25
Output: 77
```

The formula is one line long. The whole problem is about writing that line so the computer does the steps in the right order, with whole numbers.

## Understand The Problem

Look at the bounds and at the 3 steps hidden inside the formula.

**Input.** One whole number `C`, already read for you.

- Can `C` be negative? **Yes**, down to −50. A Shimla winter night can be very cold.
- Is `C` any number? **No.** It is always a multiple of 5: −50, −45, …, 95, 100.
- Does everything fit in an `int`? **Yes.** The biggest middle value is 100 × 9 = 900.

**Output.** One whole number, the temperature in Fahrenheit. It can be negative too, for example −58 for −50 °C. No unit, no decimal point.

**Process.** The formula has 3 steps: multiply by 9, divide by 5, add 32. In maths class, the order of "× 9" and "/ 5" does not matter. In code with whole numbers, it matters a lot.

> **Note:** Why is the rule "C is a multiple of 5" there? If `C` is a multiple of 5, then `C × 9` is also a multiple of 5, so `C × 9 / 5` has no remainder. The answer is exact. For a value like `C = 3`, the true answer is 37.4, and a whole-number program would print 37.

## Coming Up With The Solution

Let us convert a few readings by hand, one step at a time.

**Example 1:** `25` → `77`

Why this example? It is the first sample. 25 × 9 = 225, 225 / 5 = 45, 45 + 32 = 77. Every step is a whole number.

**Example 2:** `-40` → `-40`

Why this example? It is the second sample. −40 × 9 = −360, −360 / 5 = −72, −72 + 32 = −40. A negative input gives a negative answer, and here both scales meet.

**Example 3:** `0` → `32`

Why this example? Water freezes at 0 °C, which is 32 °F. The multiply and the divide give 0, and only the + 32 is left. Note that this case cannot catch an ordering bug, because 0 times anything is 0.

**Example 4:** `-50` → `-58`

Why this example? The smallest input. −50 × 9 = −450, −450 / 5 = −90, −90 + 32 = −58. It catches every wrong order we will see below.

**Observations.**

- Every 5 °C is exactly 9 °F. That is where the 9 and the 5 come from.
- 0 °C is 32 °F, which is why we add 32 at the end.
- The answer goes from −58 to 212. Both ends are in the tests.

### Brute force

Walk along the thermometer. Start at the bottom mark, −50 °C, which is −58 °F. Each mark up is 5 °C more and 9 °F more. Stop at `C`.

```text
cel ← −50, fah ← −58
WHILE cel < C:
    cel ← cel + 5
    fah ← fah + 9
PRINT fah
```

It is correct, because the 2 scales move together in fixed steps. But it needs a loop, which you have not learned, and a starting point you must know by heart. The formula is shorter and works for any start.

### Optimal

```text
READ C
F ← C * 9 / 5 + 32
PRINT F
```

Precedence makes this line safe as written. `*` and `/` are on the same level, so they run from left to right: first `C * 9`, then `/ 5`. Then `+ 32` runs last, because `+` is on a lower level.

**A wrong turn.** `F = 9 / 5 * C + 32`. In maths this is the same formula. In code, `9 / 5` runs first, and with whole numbers it is 1, not 1.8. So the program computes `1 * C + 32`. For `25` it prints 57 instead of 77. The judge says Wrong Answer.

> **Note:** With whole numbers, **multiply before you divide**. Dividing first throws away the decimal part early, and multiplying later makes that loss bigger.

**Another wrong turn.** `F = (C + 32) * 9 / 5`. This adds 32 at the start, not at the end. It mixes up the steps of the formula. For `25` it gives 57 × 9 / 5 = 102. The 32 must be added after the multiply and divide.

**A third wrong turn.** In Python, `C * 9 / 5 + 32` prints `77.0`, because Python's `/` always gives a decimal. The value is right, but the output is not a whole number, so it does not match. Use `//`.

## Writing The Solution

One line of work. Before you submit, check:

- Does the line multiply by 9 before it divides by 5?
- Is the 32 added last, with no brackets around `C + 32`?
- In Python, do I use `//` so the answer prints as `77`?
- Do negative inputs print with their minus sign?
- Did I test `0`, `-40`, `-50` and `100`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `25`.

[[visual:weather-club-dry-run]]

| Step | c | c * 9 | / 5 | f | printed |
|---|---|---|---|---|---|
| read | 25 | – | – | – | – |
| convert | 25 | 225 | 45 | 77 | – |
| print | 25 | 225 | 45 | 77 | `77` |

Now try the wrong formula on paper for `25`: 9 / 5 = 1, 1 × 25 = 25, 25 + 32 = 57. One early division changed the answer by 20 degrees.

**What is the time complexity?** O(1). One multiplication, one division, one addition and one print. The brute force is O(C + 50), one step for every 5 degrees from the bottom mark.

**What is the space complexity?** O(1): 2 boxes, `c` and `f`.

**Interesting observations.**

- `C / 5 * 9 + 32` also gives the right answer here, because `C` is a multiple of 5, so `C / 5` loses nothing. It would break for other values. Multiplying first is the habit that is always safe.
- With negative numbers, C++ and Java cut toward 0. Here the division is exact, so this never matters. Python's `//` rounds down, which is also exact here.
- −40 is the only temperature that is the same on both scales.

**Common mistakes.**

- `9 / 5 * C + 32`, which gives `C + 32`.
- Adding 32 too early.
- `/` in Python, which prints a decimal.
- Testing only with 0, which hides every ordering bug.

> **Note:** A test where one input is 0 can hide a bug, because 0 times anything is 0. Always add a test with a normal value and one with a negative value.

**Related problems.** `rectangle-area-perimeter` shows how a missing bracket changes a formula. `percentage-of-marks` uses the same rule, multiply before you divide, to find a percentage with whole numbers.

**Interview follow-up.** How would you go back from Fahrenheit to Celsius? `C = (F − 32) * 5 / 9`. Here the brackets are needed, because 32 must be taken away first. And if `F − 32` were not a multiple of 9, you would need to decide how to round, because whole-number division would cut the answer.

**With whole numbers, multiply before you divide: `C * 9 / 5 + 32` is right, and `9 / 5 * C + 32` is just `C + 32`.**
