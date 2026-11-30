## Problem

**Each car has an entry time and an exit time as `HH:MM`. The fee is 20 for the first hour (even for 0 minutes), then 10 for every started half hour. We must return the fee of every car from `parkingFees(enter, leave)`.**

```text
Input                                 Output
6                                     20 20 20 40 70 20
09:00 10:15 11:50 14:00 18:05 07:30
09:40 11:15 12:20 15:31 21:35 07:30
```

Car 4 stays from `14:00` to `15:31`, which is `91` minutes: the first hour plus `31` minutes, which start `2` half hours. So `20 + 2 × 10 = 40`.

## Understand The Problem

Let's not jump to code. This story has two small traps, one in the clock and one in the word "started". If we first pull out the input, the output and the rules, we will see both.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- **Input:** `n`, then a line of `n` entry times, then a line of `n` exit times. Car `i` is box `i` in **both** lines.
- **Output:** `n` fees on one line, in the same order.
- **Rule 1:** a stay of **up to 60 minutes**, even `0`, costs `20`.
- **Rule 2:** after that, every **started** half hour costs `10`. This is important: 1 extra minute already counts as a half hour.
- **Rule 3:** times are clock times. An hour has **60** minutes, not 100.

The station and Selvi are decoration. Before any logic, let's write the shape of the code:

```cpp
int minutesOf(const string& t);   // "HH:MM" -> minutes after midnight
int feeFor(int stay);             // minutes -> rupees

vector<int> parkingFees(const vector<string>& enter, const vector<string>& leave) {
    // for every car: stay = minutesOf(leave[i]) - minutesOf(enter[i]); fee = feeFor(stay)
}
```

We don't know `feeFor` yet. But we already see the plan: turn text into a number, turn the number into a fee.

### Questions about the cars

- Can there be no car? **No**. At least 1.
- How many? **Up to 5 · 10^4.**

### Questions about the times

- Always two digits each? **Yes**. `07:05`, never `7:5`.
- Can a stay cross midnight? **No**. Same day, and exit is not earlier than entry.
- Can the stay be `0`? **Yes**. The fee is still `20`.
- Longest stay? **1439 minutes**, from `00:00` to `23:59`. The biggest fee is small, so `int` is enough.

> **Note:** Here the constraints say a 32-bit `int` is fine: the biggest fee is `480`. Reading the limits is not only about finding big numbers; it also tells us when we do not need them.

### Questions about the output

- One line, single spaces. The harness prints the array we return.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's solve a few stays by hand first.

```text
14:00 -> 15:31   stay 91    extra 31  -> 2 half hours -> 20 + 20 = 40
```

**Why this example?** It is a normal stay past the first hour, where the extra minutes are not a whole number of half hours.

```text
10:00 -> 11:01   stay 61    extra 1   -> 1 half hour  -> 20 + 10 = 30
10:00 -> 11:30   stay 90    extra 30  -> 1 half hour  -> 20 + 10 = 30
```

**Why this example?** These are the edges of one half hour. One minute starts it; thirty minutes fill it exactly.

```text
11:50 -> 12:20   stay 30                               -> 20
07:30 -> 07:30   stay 0                                -> 20
```

**Why this example?** The first one crosses an hour mark on the clock, which tests our minutes. The second one is the 0-minute stay.

We will use the first sample for the hand run: it has all of these cases in six cars.

Some observations:

- `HH:MM` is `HH × 60 + MM` minutes after midnight. `09:50` is `590`, not `950`.
- The stay is the difference of two such numbers.
- "Every started half hour" is rounding **up**: the half hours are `ceil(extra / 30)`.
- With whole numbers, `ceil(x / 30)` is `(x + 29) / 30`.

### Brute force

The most direct idea walks the clock. For each car, count the minutes one by one; at minute `61`, `91`, `121` and so on a new half hour starts, so add `10`.

```python
fee = 20
for minute in range(1, end - start + 1):
    if minute > 60 and (minute - 61) % 30 == 0:
        fee += 10
```

This is correct, and it follows the story closely. But it can take `1439` steps for a single car, and the `61` and `% 30` are easy to get wrong. One formula does the same job.

### Optimal

Turn the times into minutes, take the stay, and round up. Starting from index 0 of the first sample:

- Car 0: `09:00` is `540`, `09:40` is `580`. Stay `40`, at most `60`: fee `20`.
- Car 1: `615` to `675`. Stay `60`: fee `20`.
- Car 2: `710` to `740`. Stay `30`: fee `20`.
- Car 3: `840` to `931`. Stay `91`, extra `31`, `(31 + 29) / 30 = 2`: fee `40`.
- Car 4: `1085` to `1295`. Stay `210`, extra `150`, `(150 + 29) / 30 = 5`: fee `70`.
- Car 5: `450` to `450`. Stay `0`: fee `20`.

```python
def fee_for(stay):
    if stay <= 60:
        return 20
    extra = stay - 60
    halves = (extra + 29) // 30
    return 20 + 10 * halves
```

A wrong turn worth seeing: it is tempting to read `11:50` as the number `1150` and `12:20` as `1220`. The difference is `70`, so the car pays `30` instead of `20`. Another slip is `extra // 30`, which rounds down: car 3 then pays `20 + 10 = 30` instead of `40`. **Lesson: before doing maths with a clock time, turn it into one unit (minutes). And when a story says "started", round up.**

## Writing The Solution

If the examples and the formula are done, this part is easy. Some sanity checks before we write:

- Is every time turned into `h × 60 + m`? Yes, in `minutesOf`.
- Do we subtract entry from exit, in that order? Yes, so the stay is never negative.
- Does a stay of exactly `60` cost `20`? Yes, the test is `stay <= 60`.
- Does a stay of `61` cost `30`? Yes, `(1 + 29) / 30 = 1`.

[[code-tabs]]

Notice how short this part is. The real work was in reading "started" and the clock correctly.

## Testing / Reflection

Let's watch the code on the first sample: for each car we see the two times, the stay in minutes and the fee.

[[visual:parking-fee-dry-run]]

### What is the time complexity?

Each car needs a fixed number of steps, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the array of fees we return, plus the input arrays.

### Interesting observations

- Clock times have mixed units: hours of 60 minutes. One conversion to minutes removes the trouble.
- `(x + 29) / 30` is the whole-number way to round `x / 30` up. In general, `(x + b - 1) / b`.
- A fixed first slab (the first hour) is the same idea as the first slab of an electricity bill.

### Common mistakes

- Reading `HH:MM` as `HHMM`.
- Rounding the half hours down.
- Giving a free pass to a stay of `0` minutes.
- Starting the half hours from minute `0` instead of from minute `60`.

### Edge cases our tests check

Stays of `0`, `1`, `60`, `61`, `90`, `91`, `120` and `121` minutes, stays that cross an hour mark, the first and the last minute of the day, the longest stay of `1439` minutes, and `5 · 10^4` cars.

### Interview follow-ups

- "Cars may leave the next day." Add `1440` to the exit minutes when the exit is earlier than the entry.
- "Cap the fee at 200 for the day." Take the smaller of the fee and `200`.

**Reflection links a new idea to an old one: a clock time is two numbers in two units, and the same rounding-up trick works for every "started" rule.**
