## Problem

**A wall timer counts only minutes. For each reading `m`, print it like a clock as `H:MM`: full hours with no extra zero, a colon, and the minutes left over with exactly 2 digits. Do it inside a void function `printTime(m)`.**

```text
Input          Output
3              1:05
65             0:00
0              10:00
600
```

`65` minutes is 1 full hour and 5 minutes left, and 5 is written `05`. `0` is `0:00`. `600` is exactly 10 hours, so the minutes part is `00`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions are about the **format** of the answer, and format mistakes are the ones that fail the most tests.

Let's break the statement into its **key parts**:

- We get `t` **readings**, one number per line.
- Each reading is a number of **minutes** `m`.
- For each reading we print **one line** in the form `H:MM`.
- The **hours** have no extra zero: `1:05`, never `01:05`.
- The **minutes** always have **2 digits**: `1:05`, never `1:5`.
- The problem asks for a **void function**. A void function does a job, here printing one line, and gives no value back. This is new: so far our functions returned a number.

Before any logic, let's write the shape of the code:

```cpp
void printTime(int m) {
    // print m as H:MM, then a new line
}
```

We don't know the body yet. But we know what goes in (one number), what comes out (nothing is returned, one line is printed), and who calls it (`main`, once per reading).

### Questions about the readings

- Can a reading be zero? **Yes**. It must print `0:00`.
- Can it be negative? **No**. The smallest reading is `0`.
- How big can it be? **Up to 10^6.** This fits easily in an `int`.
- Can it be less than one hour? **Yes**, and then the hours part is `0`.

> **Note:** "How big can it be?" matters here for a reason you may not expect. `10^6` minutes is `16666` hours, so the hours part can have 5 digits. Never assume hours are at most 2 digits, like on a real clock.

### Questions about the output

- One line per reading, in the order of the input.
- Exactly one colon, no spaces.
- The minutes part is between `00` and `59`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
125   ->  2:05
```

**Why this example?** It is a normal case: some hours and a few minutes. It also needs the leading zero, because 5 is below 10.

```text
59    ->  0:59
```

**Why this example?** It is less than one hour, so the hours part is `0`, and the minutes already have 2 digits.

```text
600   ->  10:00
```

**Why this example?** The minutes part is `0`, which must print as `00`, and the hours have 2 digits, which must stay as they are.

We will use `125` for our hand run. It has both parts and it needs the leading zero.

Some observations:

- One hour is **60** minutes, so we are really splitting `m` into groups of 60.
- The number of full groups is the hours. The part that does not fill a group is the minutes.
- The minutes part is always between `0` and `59`, so it has 1 or 2 digits. Only the 1-digit case needs extra work.

### Brute force

The most direct idea: take away 60 minutes again and again, and count how many times you can.

```python
hours = 0
while m >= 60:
    m -= 60
    hours += 1
# now m holds the minutes left over
```

On `125`: take away 60, left `65`, hours `1`. Take away 60, left `5`, hours `2`. Now `5 < 60`, so we stop: `2` hours and `5` minutes.

This is correct. But for `m = 10^6` the loop runs `16666` times for **one** reading, and we may have `5·10^4` readings. That is about 800 million steps, too slow.

### Optimal

Taking away 60 again and again is exactly what **division** does. From stage S1 we know two operators:

- `m / 60` (in Python `m // 60`) is how many full times 60 fits in `m`: the **hours**.
- `m % 60` is what is left after that: the **minutes**.

So the split is one step each. Now the printing. If `minutes < 10`, we print a `0` first, then the minutes. Otherwise we print the minutes as they are.

```python
def print_time(m):
    hours = m // 60
    minutes = m % 60
    if minutes < 10:
        print(f"{hours}:0{minutes}")
    else:
        print(f"{hours}:{minutes}")
```

Let's run it by hand on `125`, line by line:

- `hours = 125 // 60 = 2`, because 60 fits twice in 125.
- `minutes = 125 % 60 = 5`, because `125 - 2 * 60 = 5`.
- Is `5 < 10`? Yes. Print `2`, then `:0`, then `5`: the line is `2:05`.

> **Note:** A void function has no `return` value, so we cannot "print the answer in main". The function itself does the printing. `main` only reads and calls. That is why the statement says `printTime`, not `getTime`.

A wrong turn worth seeing: a common first try writes `minutes = m / 60` because "minutes come from dividing by 60". On `125` it gives `2:02`. The division gives the number of **groups**, and the remainder gives what is **left**. **Lesson: `/` answers "how many full groups?", `%` answers "how much is left over?". Say the question in words before you pick the operator.**

A second wrong turn: padding both parts, like `%02d:%02d`. It prints `02:05`, and the statement asked for hours with no extra zero. **Lesson: read the format rules for each part separately.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the function `void`, and does it print exactly one line, with the new line at the end? Yes.
- Hours with `/` and minutes with `%`, not the other way round? Yes.
- Is the `0` added only when the minutes are below 10? Yes, so `10` prints as `10`, not `010`.
- Are the hours printed as they are, with no padding? Yes.

[[code-tabs]]

In C, `printf("%d:%02d", ...)` does the same job: `%02d` means "at least 2 digits, fill with a leading zero". It is good to know the trick, but first make sure you can write the `if` yourself.

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the split, the check for a leading zero, and the printed line.

[[visual:timer-dry-run]]

### What is the time complexity?

Each reading does one division, one remainder and one print, so it is `O(1)` per reading and the time complexity is `O(t)` overall. The brute force is `O(m / 60)` per reading, which is why we replaced the loop with `/` and `%`.

### What is the space complexity?

`O(1)` extra. We keep only `hours` and `minutes` for the current reading.

### Interesting observations

- `/` and `%` always come as a pair: `m = hours * 60 + minutes`. You can check any answer this way: `2 * 60 + 5 = 125`.
- A void function is the right tool when the job is "do something", like printing, and nobody needs a value back.
- The same split works for seconds to minutes, days to weeks, or paise to rupees. Only the 60 changes.

### Common mistakes

- Forgetting the leading zero, so `65` prints as `1:5`.
- Using `m / 60` for the minutes, so `65` prints as `1:01`.
- Padding the hours, so `65` prints as `01:05`.
- Printing a `0` before minutes that already have 2 digits, so `70` prints as `1:010`.
- Forgetting the new line, so all answers end up on one line.

### Edge cases our tests check

Zero minutes, readings just below and just above a full hour (`59`, `60`, `61`), minutes from `0` to `9` that need padding, hours growing from 1 digit to 2 digits (`599`, `600`), whole hours, the largest reading `10^6`, and long inputs of `5·10^4` readings.

### Interview follow-ups

- "Print seconds as `H:MM:SS`." Split twice: first by 3600 for hours, then the rest by 60.
- "Go the other way: read `H:MM` and print the minutes." Multiply the hours by 60 and add the minutes.

**Reflection links a new idea to an old one: `/` and `%` from stage S1 are now inside a function we can call again and again, and the function prints instead of returning.**
