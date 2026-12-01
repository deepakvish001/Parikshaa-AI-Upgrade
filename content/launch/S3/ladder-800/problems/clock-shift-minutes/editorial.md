## Problem

**A 24-hour clock shows the time `HH:MM`. For each of `t` commands, move it by `d` minutes, forward when `d` is positive and backward when `d` is negative, and print the new time as `HH:MM` with 2 digits each. `d` can be as large as 10^18 in size.**

```
Input:
4
10:00 -30
23:45 30
07:05 1440
18:20 1000000000000000000

Output:
09:30
00:15
07:05
05:00
```

30 minutes before 10:00 is 09:30. 30 minutes after 23:45 the clock passes midnight and shows 00:15. 1440 minutes is exactly 1 day, so 07:05 stays 07:05. The last command is huge, but only its remainder after full days matters, and that remainder moves 18:20 to 05:00.

## Understand The Problem

In our own words: the big clock on platform 1 of Itarsi junction is being tested. It shows hours from 00 to 23 and minutes from 00 to 59. A test command says "move by `d` minutes". We print what the clock shows afterwards. Each command starts from its own time; the commands do not add up.

The phrases that matter:

- **"24-hour clock".** After 23:59 comes 00:00. Before 00:00 comes 23:59. The clock goes round in a circle of 24 · 60 = 1440 minutes.
- **"backward when `d` is negative".** The clock can also be moved back, past midnight into the day before. 00:10 moved by -20 shows 23:50.
- **"as large as 10^18 in size".** That is more than 2 · 10^9, so `d` does not fit in a 32-bit `int`. In C++ it needs `long long`, in Java `long`. In JavaScript a plain `Number` keeps only about 16 exact digits, so it needs `BigInt`.
- **"`HH:MM` with 2 digits each".** 7 hours 5 minutes is printed as `07:05`, not `7:5`. Midnight is `00:00`. The checker compares the text exactly.
- **The input line `HH:MM d`.** The time comes with a colon and leading zeros, like `07:05`, and `d` follows after 1 space. So we must split the time at the colon, or read it with a format that skips the colon. Reading `07:05` as 1 number does not work.

**The clue in the statement.** A clock "goes round", and "after 23:59 comes 00:00". When a statement describes something that wraps around a circle, the tool is the remainder operator `%`. Turn the time into minutes since midnight, add `d`, and take the remainder by 1440. The limit on `d`, up to 10^18, says loudly that we may not move the clock 1 minute at a time; and the word "negative" warns that the remainder may be negative in some languages.

> **Note:** A wrap-around always means `%`. A negative number inside that `%` always means you must check what your language does with the sign.

## Coming Up With The Solution

**The first question to ask:** how do we turn the clock into a single number that `%` can handle?

Count minutes from midnight. `HH:MM` becomes `now = HH · 60 + MM`, a number from 0 to 1439. Back from a number `x` in that range: the hour is `x / 60` (whole division) and the minute is `x % 60`. Now moving the clock is adding: the new reading is `now + d`, brought back into the range 0 to 1439 by removing full days.

Let us check this on small cases.

**Example 1:** `23:45` and `d = 30`.

**Why this example?** It passes midnight forwards. `now = 23 · 60 + 45 = 1425`. `1425 + 30 = 1455`. `1455 % 1440 = 15`. Hour `15 / 60 = 0`, minute `15 % 60 = 15`. Printed with 2 digits: `00:15`. The remainder did the wrap for us.

**Example 2:** `07:05` and `d = 1440`.

**Why this example?** 1440 is a full day. `425 + 1440 = 1865`, and `1865 % 1440 = 425`, which is `07:05` again. It also shows the format: the hour 7 must be printed as `07`, and the minute 5 as `05`.

**Example 3:** `00:10` and `d = -20`.

**Why this example?** It passes midnight backwards. `now = 10`. `10 + (-20) = -10`. The right answer is 10 minutes before midnight, which is `23:50`, the reading `1430`. In maths, the remainder of -10 by 1440 is 1430, because `-10 = 1440 · (-1) + 1430`. So we need a remainder from 0 to 1439 even when the left side is negative.

**Example 4:** `18:20` and `d = 10^18`.

**Why this example?** It is the 4th line of sample 1. 10^18 minutes is far too many to step through, but full days change nothing, so only `d % 1440` matters. 10^18 divided by 1440 leaves 640, and `1100 + 640 = 1740`, which gives `1740 % 1440 = 300`: `05:00`.

**Example 5:** `00:00` and `d = -10^18`.

**Why this example?** It is the most negative case. `now + d` is -10^18. A remainder from 0 to 1439 is still well defined: it is 800, so the clock shows `13:20`. A correct solution must handle it without overflow: `now + d` stays between -10^18 and 10^18 + 1439, far inside `long long`.

**Example 6:** `23:59` and `d = 1`, then `00:00` and `d = -1`.

**Why this example?** These are the 2 smallest steps across midnight, 1 in each direction. `1439 + 1 = 1440`, and `1440 % 1440 = 0`, so the clock shows `00:00`, never `24:00`. Going back, `0 + (-1) = -1`, the true remainder is 1439, and the clock shows `23:59`. If your code gets these 2 lines right, both edges of the circle work. Keep them as your first 2 tests for any clock problem.

**The tempting wrong turn.** In C++ or Java, write `r = (now + d) % 1440` and print `r / 60` and `r % 60`. Try the samples. In sample 1, the first line is `10:00 -30`: `600 - 30 = 570`, positive, so `570 % 1440 = 570` and the output `09:30` is right. Every other line of both samples also has `now + d >= 0`. All samples pass. **But this gives the wrong answer!** On Example 3, `now + d = -10`. In C++ and Java, `-10 % 1440` is `-10`, not 1430: the remainder takes the sign of the left side. Then `-10 / 60` is 0 and `-10 % 60` is -10, so the program prints `00:-10`. With `now + d = -90` it prints `-1:-30`. The hidden tests have many commands that go back past midnight, and every one of them fails.

### Brute force

Do what a real clock does: tick 1 minute at a time. Moving back by 1 minute is the same as moving forward by 1439 minutes, so moving by `d` minutes is the same as moving forward by `d mod 1440` minutes, a number from 0 to 1439. Python's `%` gives exactly that number. Then tick forward that many times: the minute goes up by 1; at 60 it becomes 0 and the hour goes up; at hour 24 the hour becomes 0.

```
k = d mod 1440            # 0..1439, also for negative d
repeat k times:
    mm += 1
    if mm == 60: mm = 0; hh += 1
    if hh == 24: hh = 0
print hh:mm with 2 digits each
```

It is slow only in a small way, at most 1439 ticks per command. Its value is that it is obviously right: it moves the clock like a clock. We use it to check the fast solution on many random commands.

### Optimal

Compute the reading directly:

```
now = HH * 60 + MM
r = (now + d) % 1440
if r < 0: r = r + 1440       # C++, Java, C, JavaScript
print (r / 60) and (r % 60), 2 digits each
```

Why is it correct? Adding a full day, 1440 minutes, does not change what the clock shows. So 2 readings that differ by a multiple of 1440 are the same time. The value `now + d` and its true remainder by 1440 differ by a multiple of 1440, so they show the same time, and the true remainder lies in 0 to 1439, where each number is exactly 1 reading.

Now the language detail. In C++, Java, C and JavaScript, `x % 1440` for a negative `x` is in the range -1439 to 0. It differs from the true remainder by exactly 1440 when it is not 0. So adding 1440 once, when it is negative, gives the true remainder. A common one-line form is `((x % 1440) + 1440) % 1440`; it works for both signs. In Java there is also `Math.floorMod(x, 1440)`, which returns the true remainder directly. In Python, `x % 1440` is already from 0 to 1439 for every `x`.

The work is a few operations per command, so the whole input is `O(t)`.

**Why `((x % m) + m) % m` works for every sign.** Take `m = 1440` and look at 3 values of `x`.

- `x = 1455`, positive. `1455 % 1440 = 15`. Then `15 + 1440 = 1455`, and `1455 % 1440 = 15` again. The second `%` undoes the extra 1440, so positive values are not changed.
- `x = -10`, negative. In C++ `-10 % 1440 = -10`. Then `-10 + 1440 = 1430`, and `1430 % 1440 = 1430`. That is the true remainder.
- `x = -1440`, a whole number of days back. `-1440 % 1440 = 0`. Then `0 + 1440 = 1440`, and `1440 % 1440 = 0`. Without the second `%` we would get 1440, which is the reading "24:00", and a clock never shows that. This is why the last `% m` is needed, and why "add 1440" alone is only safe inside an `if r < 0`.

Here is the same remainder in our languages, side by side:

| expression | C++ / Java / C | JavaScript | Python |
|---|---|---|---|
| `-10 % 1440` | -10 | -10 | 1430 |
| `-90 / 60` | -1 | -1.5 | -1.5 |
| `-90 // 60` | (none) | (none) | -2 |

The division row matters too. C++, Java and C round a whole-number division toward 0, so `-90 / 60` is -1, not -2. That is why the broken program prints `-1:-30` for -90: both the hour and the minute come out of a negative number. Once the reading is fixed into 0 to 1439 before dividing, all languages agree, because then nothing is negative.

> **Note:** In C++ and Java, `a % m` has the sign of `a`. When `a` can be negative, write `((a % m) + m) % m`, or `Math.floorMod(a, m)` in Java. Python's `%` already gives a value from 0 to `m - 1`.

**C++ details.** Read each line with `scanf("%d:%d %lld", &hh, &mm, &d)`: the colon in the format string skips the `:` in the input. `d` must be `long long`. Print with `"%02lld:%02lld"`: the `02` means "at least 2 digits, padded with zeros". Since the answer is short, `printf` and `snprintf` are fine; for 10^4 lines we still collect the output in 1 string.

**Java details.** Read a line, split it, take the hour and minute with `substring`, and read `d` with `Long.parseLong`. `Integer.parseInt` would throw an exception on an 18-digit number. Use `Math.floorMod(now + d, 1440L)` and format with `String.format("%02d:%02d", ...)`.

**JavaScript details.** `Number("1000000000000000123")` rounds to a nearby multiple of 128, so its remainder by 1440 can be wrong. Read `d` as `BigInt`, and remember that `BigInt` `%` also keeps the sign of the left side.

## Writing The Solution

A checklist from the statement, before typing:

- Is `d` read into a 64-bit type, or `BigInt` in JavaScript?
- Is the remainder brought into 0 to 1439 for a negative `now + d`?
- Are the hour and the minute both printed with 2 digits?
- Does every command start from its own time?

[[code-tabs]]

The Python version relies on Python's `%`. The C++ and C versions compute `(now + d) % 1440` and then add 1440 and take `% 1440` again. The Java version uses `Math.floorMod`. The JavaScript version does the same arithmetic with `BigInt`. All 5 print 2 digits for the hour and the minute.

**Printing 2 digits in each language.** The format is the second half of this problem, so here is the exact tool in each language:

- C++ and C: `printf("%02d:%02d", h, m)`, or `%02lld` for `long long`. The `0` asks for zeros, the `2` for a width of 2.
- Java: `String.format("%02d:%02d", h, m)`, the same codes.
- Python: an f-string with `:02d`, like `f"{h:02d}:{m:02d}"`.
- JavaScript: `String(h).padStart(2, "0")`, which adds zeros on the left until the text is 2 characters long.

All 4 tools pad only when the number has 1 digit. A number with 2 digits, like 23, stays as it is. That is exactly what a clock needs, because after the fix the hour is never more than 23 and the minute never more than 59.

A small habit helps when an answer looks wrong: print the reading `r` itself, before you format it. If `r` is outside 0 to 1439, the bug is in the remainder. If `r` is right but the text is wrong, the bug is in the format. The 2 halves of the problem fail in different ways, so test them apart.

## Testing / Reflection

Let us watch the code on sample 1.

[[visual:clock-shift-dry-run]]

`10:00 -30` gives the reading 570, which is `09:30`. `23:45 30` gives 1455, and the remainder 15 is `00:15`. `07:05 1440` gives back 425, `07:05`. `18:20` with 10^18 gives 300, `05:00`. The 4 lines match.

First run the 2 samples. Then the cases that break the wrong ideas:

- `00:10 -20`: expected `23:50`. The version without the fix prints `00:-10`.
- `00:00 -1`: expected `23:59`. The smallest step back across midnight.
- `00:00 -1000000000000000000`: expected `13:20`. The most negative `d`.
- `07:00 5`: expected `07:05`. A version that prints plain numbers gives `7:5`.
- `12:34 999999999999999999`: a JavaScript version with `Number` loses the last digits of `d` and prints a wrong time.

Then the stress test: the brute force against the solution on many random commands with `d` from -3000 to 3000, so that both directions and both midnights appear often.

```
for i in $(seq 1 300); do
  echo "$i 100 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 solution.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 300 rounds matched. With the C++ version that has no fix, the loop stopped in round 1: more than 1 command in 3 goes back past midnight.

For time: 10^4 commands take about 0.02 seconds in Python and much less in C++.

**Time complexity:** O(1) per command, O(t) in total.

**Space complexity:** O(t) for the output text.

Interesting observations:

- **Minutes since midnight turn a clock into 1 number.** All the work becomes 1 addition and 1 remainder.
- **Full days never matter.** That is why a 10^18-minute command is as cheap as a 30-minute one.
- **The bug only shows with a negative left side.** The C++ code with plain `%` is correct for every command with `now + d >= 0`, even 1 that goes many days ahead. That is exactly why it passes the samples.
- **The sample with 10^18 is a warning, not a test of speed.** It is there to make you choose a 64-bit type. In JavaScript it already breaks a `Number` version, because `1100 + 10^18` cannot be stored exactly; in C++ and Java it breaks an `int` version.

Common mistakes:

- Reading `d` into a 32-bit `int`: 10^18 does not fit, and in C++ `scanf("%d")` gives a wrong value.
- Using a JavaScript `Number` for 18-digit values.
- Printing `7:5` instead of `07:05`.
- **The trap this problem trains: a negative `%`.** In C++, Java, C and JavaScript the remainder keeps the sign of the left side: `-10 % 1440` is -10. So a clock moved back past midnight shows a negative hour or minute, like `00:-10`. Python is different: `-10 % 1440` is 1430. The samples here never go back past midnight, so the plain `%` passes them all. Before every submit, look at each `%` in your code and ask: can the left side be negative? If yes, write `((x % m) + m) % m` or `Math.floorMod`, and test 1 case that crosses 0 backwards, like `00:10 -20`.

Related problems: `balance-sign-check` in this chapter (a remainder of a running total that can be negative) and `clock-wrap-modulo` in the chapter on language pitfalls (a pointer on a ring moved by huge positive and negative steps).

Interview follow-ups:

- **What if the clock is a 12-hour clock with AM and PM?** Compute the same reading from 0 to 1439, then the hour `h = r / 60` becomes `12` when `h % 12` is 0, else `h % 12`, with `AM` for `h < 12` and `PM` otherwise.
- **What if we must also print how many times the clock passes midnight?** That is the floor of `(now + d) / 1440`: in Python `(now + d) // 1440`, in C++ you must round toward minus infinity yourself, because `/` rounds toward 0.
- **What if the commands add up, each starting where the last one ended?** Keep `now` from command to command and apply the same formula each time; the reading always stays from 0 to 1439, so it never grows.
- **What if the clock also shows seconds, and `d` is in seconds?** The circle is now 24 · 60 · 60 = 86400 seconds. The reading is `HH · 3600 + MM · 60 + SS`, the remainder is taken by 86400, and the answer is printed as `HH:MM:SS`, again with 2 digits for each part.

**Every `%` whose left side can be negative needs a fix in C++, Java and JavaScript: write `((x % m) + m) % m`, and print a clock with 2 digits.**
