## Problem

**A storage tank holds `C` litres (1 ≤ C ≤ 10^12) and starts empty. Every minute, `a` litres flow in and `b` litres flow out (0 ≤ b < a ≤ 10^6). Print the number of whole minutes until the tank is full, and then the same time as `h:mm`, hours and minutes, with the minutes always written with 2 digits.**

```text
Input:  1000 7 2
Output: 200
        3:20
```

This revision problem joins 4 ideas from the module: a net rate made from 2 rates, a ceil division with whole numbers, 64-bit values, and a zero-padded print. None of them is hard alone. Getting all 4 of them right in one short program is the real test.

## Understand The Problem

Let us read the statement slowly and ask the questions a careful programmer asks before writing any code.

**Input.** One line with 3 whole numbers: the capacity `C`, the inflow `a` and the outflow `b`. The starter has already read them into `long long` (C, C++) or `long` (Java).

- Can `b` be 0? **Yes.** Then nothing leaks out, and only `a` matters.
- Can `b` be equal to or more than `a`? **No.** The statement promises `b < a`. So the tank always gains water and always fills in the end. Without this promise we would need an `if` to print "never", and `if` belongs to the next module.
- Can `C` be bigger than the `int` limit? **Yes.** `C` can be 10^12, while `int` stops at 2147483647, about 2.1·10^9. So `C` must be read into a 64-bit box. The starter does that for you, but you must not copy it into an `int` later.
- How big can the answer be? When `a − b = 1` and `C = 10^12`, the tank needs 10^12 minutes. That is also far past the `int` limit.

**Output.** 2 lines. Line 1: the whole minutes, a plain number. Line 2: the hours, a colon, and the minutes left over, with 2 digits, like `3:20`, `0:05` or `16666666666:40`. The hours are not padded and have no upper limit; only the minutes part has a fixed width of 2.

**Process.** Find how many litres the tank really gains in one minute. Divide the capacity by that, rounding **up**. Split the minutes into hours and leftover minutes.

> **Note:** "Whole minutes until full" means we count a minute even if the tank becomes full part of the way through it. The operator checks the tank at the end of each minute, so a tank that is full at 14.3 minutes is reported as full at minute 15. This is why we round up and never down.

## Coming Up With The Solution

Before any formula, let us watch a small tank fill, minute by minute. Small cases show the rule; the formula only writes it down.

**Example 1:** `10 3 1` → `5` and `0:05`

Why this example? It is small enough to follow every minute by hand, and it shows where the net rate comes from. Each minute 3 litres come in and 1 litre goes out.

| Minute | In so far | Out so far | In the tank |
|---|---|---|---|
| 1 | 3 | 1 | 2 |
| 2 | 6 | 2 | 4 |
| 3 | 9 | 3 | 6 |
| 4 | 12 | 4 | 8 |
| 5 | 15 | 5 | 10 |

After every minute the tank holds 2 more litres. The 2 is just `a − b`. So the tank holds `(a − b) × m` litres after `m` minutes. It is full at minute 5, because 2 × 5 = 10. The answer `0:05` shows the padding rule: 5 minutes is written `05`.

**Example 2:** `1000 7 2` → `200` and `3:20`

Why this example? It is the first sample. The net rate is 7 − 2 = 5 litres a minute, and 1000 / 5 = 200 exactly. No rounding is needed. Then 200 minutes is 3 hours (180 minutes) and 20 minutes more: `3:20`. A program that ignores the outflow divides by 7 and gets 143, which is far too early.

**Example 3:** `100 7 0` → `15` and `0:15`

Why this example? It is the first case where the division is not exact. The tank gains 7 litres a minute. After 14 minutes it holds 98 litres: not full. During minute 15 it reaches 100. So the answer is 15, even though 100 / 7 = 14.28… A whole-number division gives 14, which is wrong. The last, part-full minute counts.

**Example 4:** `5000000001 3000 500` → `2000001` and `33333:21`

Why this example? It is the second sample, and it breaks 2 things at once. `C` is about 5·10^9, so an `int` read goes wrong. And the net rate 2500 goes into 5000000000 exactly 2000000 times, with 1 litre left over. That 1 litre needs one more minute: 2000001. Then 2000001 = 33333 × 60 + 21, so the clock form is `33333:21`.

**Observations.**

- The tank's level after `m` minutes is `(a − b) × m`. Inflow and outflow never need to be tracked apart. Call `net = a − b`.
- We want the smallest whole `m` with `net × m ≥ C`. That smallest `m` is the **ceil** of `C / net`: the division rounded up.
- When `net` divides `C` exactly, the ceil is just `C / net`. When it does not, the ceil is one more than the cut.
- The clock form is the usual split: `h = T / 60` and `mm = T % 60`. Since `mm` is always from 0 to 59, it fits in 2 digits, so a width of 2 with zero fill always works.

> **Note:** A ceil with whole numbers is `(C + net − 1) / net`. Why does it work? Adding `net − 1` pushes any value that is not exact past the next multiple of `net`, so the cut lands one higher. But an exact value is pushed only to just below the next multiple, so the cut stays where it was. For C = 100, net = 7: (100 + 6) / 7 = 106 / 7 = 15. For C = 1000, net = 5: (1000 + 4) / 5 = 1004 / 5 = 200.

Let us check that `− 1` matters, because it is the easiest part to forget. If we wrote `(C + net) / net`, then for C = 1000, net = 5 we would get 1005 / 5 = 201: one minute too many on every exact case. And `C / net + 1` has the same problem: it is right for 100 7 0 (14 + 1 = 15) but wrong for 1000 7 2 (200 + 1 = 201). Both ideas pass some tests and fail others, which is the worst kind of bug. Only `(C + net − 1) / net` is right on both kinds.

**What about the size?** The biggest middle value is `C + net − 1`, at most 10^12 + 10^6 − 1. That is about 10^12, so it fits in 64 bits with room to spare (the 64-bit limit is about 9.2·10^18). It is also below 2^53 − 1, about 9·10^15, so in JavaScript a plain `Number` holds every value exactly.

**Why not use a `double`?** You could write `ceil((double) C / net)`. For small numbers it works, but it is a risky habit. A `double` keeps about 15 to 16 digits. The true quotient can be a whole number plus a tiny part, like 2000000.0004 in the second sample. With these limits a `double` still keeps that part, but with values near 10^16 it would be lost, or a whole number could come out as 1999999.99999, and then `ceil` moves the wrong way. The whole-number ceil has no such risk: it is exact for every input that fits in 64 bits. In this module we print decimals only when the answer really has decimals; here the answer is a count of minutes, so whole numbers are the right tool.

**Checking the clock form.** The split into hours and minutes is the same one used for seconds and minutes in earlier problems, but 3 small cases are worth doing by hand because each one tests a different part. 59 minutes: `59 / 60 = 0` and `59 % 60 = 59`, so `0:59`. 60 minutes: `60 / 60 = 1` and `60 % 60 = 0`, so `1:00`; the minutes part must show 2 zeros. 61 minutes: `1:01`; here the padding adds one zero in front of the 1. If your program gets these 3 right, the clock line is right for every `T`.

### Brute force

The most literal way is the table from Example 1: pour water in one minute at a time and stop when the tank is full.

```text
level ← 0, T ← 0
REPEAT while level < C:
    level ← level + a − b
    T ← T + 1
PRINT T, then T / 60 ":" T % 60 with 2 digits
```

This is surely right, because it does exactly what the story says. But it needs a loop, which comes in the next module, and it is far too slow: for `C = 10^12` and `net = 1` it would run 10^12 times, many hours of work. Our checker in Python uses a cheaper exact way instead: it keeps `C / net` as a `Fraction` and rounds it up with `math.ceil`. That is still a different road to the same answer, so it can catch mistakes in the formula.

### Optimal

```text
READ C, a, b                 (64-bit)
net ← a − b
T   ← (C + net − 1) / net    (whole-number division: this is the ceil)
h   ← T / 60
mm  ← T % 60
PRINT T
PRINT h ":" mm               (mm with width 2, zero fill)
```

For `1000 7 2`: net = 5, T = 1004 / 5 = 200, h = 3, mm = 20. For `5000000001 3000 500`: net = 2500, T = 5000002500 / 2500 = 2000001 (the cut drops the 0.9996), h = 33333, mm = 21.

The zero-padded print in each language:

- C and Java `printf`: `"%lld:%02lld"` and `"%d:%02d%n"`.
- C++: `h << ":" << setw(2) << setfill('0') << mm`.
- Python: `f"{h}:{mm:02d}"`.
- JavaScript: `h + ":" + String(mm).padStart(2, "0")`.

**A wrong turn: ignoring the outflow.** `(C + a − 1) / a` reads naturally: "capacity over inflow". But the outflow never stops. For `1000 7 2` it prints 143 instead of 200. The tank would be reported full while it holds only 715 litres.

**Another wrong turn: floor instead of ceil.** `C / (a − b)` is right whenever the division is exact, so it passes the first sample. For `100 7 0` it prints 14, but after 14 minutes the tank holds only 98 litres. For the second sample it prints 2000000 instead of 2000001.

**A third wrong turn: reading `C` as `int`.** `int C;` with `scanf("%d")` or `cin >>` cannot hold 5000000001. In C it wraps to a different number, and the whole answer is wrong. In Java, `in.nextInt()` stops the program with an error. Read `C` as `long long` / `long`.

**A fourth wrong turn: no padding.** Printing `h:mm` as `h + ":" + mm` gives `3:5` for 185 minutes. The clock form needs `3:05`.

## Writing The Solution

Check these before you submit:

- Are `C`, the net rate and the answer all in 64-bit boxes?
- Do I subtract the outflow: `net = a − b`?
- Is my division a **ceil**, `(C + net − 1) / net`, and not a plain cut?
- Does `1000 7 2` print exactly 200, not 201? (This catches `C / net + 1`.)
- Does `100 7 0` print 15, not 14?
- Is the second line `h:mm` with `mm` always 2 digits, like `0:05`?
- Are there exactly 2 lines, the minutes first?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `1000 7 2`.

[[visual:tank-fill-dry-run]]

| Step | C | a | b | net | T | h | mm |
|---|---|---|---|---|---|---|---|
| read | 1000 | 7 | 2 | – | – | – | – |
| net | 1000 | 7 | 2 | 5 | – | – | – |
| ceil | 1000 | 7 | 2 | 5 | 200 | – | – |
| split | 1000 | 7 | 2 | 5 | 200 | 3 | 20 |

Then 200 and `3:20` are printed. Now trace the second sample in your head: net = 2500, T = (5000000001 + 2499) / 2500 = 5000002500 / 2500 = 2000001, h = 33333, mm = 21. If your program prints 2000000, the ceil is missing. If it prints a negative or tiny number, `C` went through an `int`.

**How the tests are built.** The hidden tests follow the traps one by one. Some divisions are exact and some are not, so both a plain cut and `C / net + 1` fail somewhere. Some have `b = 0` and some have `b = a − 1`, the slowest possible fill. Some capacities sit just past 2^31 and 2^32, so an `int` read breaks. Some answers have fewer than 10 minutes after the hours, so a missing pad shows. And the largest test needs 10^12 minutes, which only a 64-bit answer can hold.

**What is the time complexity?** O(1). A subtraction, an addition, 3 divisions or remainders and 2 prints, whatever the size of the tank. The minute-by-minute brute force is O(T), up to 10^12 steps, which is why we never use it on large tests.

**What is the space complexity?** O(1): 7 number boxes.

**Interesting observations.**

- The ceil trick `(x + y − 1) / y` is the same one used for buses for a school trip or boxes for mangoes. Here the "boxes" are minutes, and each holds `net` litres.
- The minutes `mm` can never be 60 or more, because `% 60` always gives 0 to 59. So `h:mm` never shows `3:60`; it shows `4:00`.
- The hours can be huge: 10^12 minutes is 16666666666 hours, more than 1.9 million years. The format does not cap the hours, so do not pad or limit them.
- If the tank already held some water, say `W` litres, we would only replace `C` by `C − W`. The rest of the program stays the same.

**Common mistakes.**

- Dividing by `a` and forgetting `b`.
- Cutting down instead of rounding up.
- Rounding up with `C / net + 1`, which adds an extra minute when the division is exact.
- Reading `C` into `int`, or storing `T` in `int` after a 64-bit division.
- Printing `3:5` instead of `3:05`.
- In C++, using `setfill('0')` and then printing more numbers later: the fill stays on. Here we print `T` first, so it is safe.

> **Note:** For any ceil division, always test both kinds of input: one where the division is exact (`1000 7 2`) and one where it is not (`100 7 0`). Many wrong formulas pass one kind and fail the other.

**Related problems.** `simple-interest-total` revises 64-bit products and the order of `*` and `/`. `clock-hands-angle` uses time in hours and minutes, and works in whole numbers to avoid decimals.

**Interview follow-up.** What changes if `b` could be bigger than or equal to `a`? Then the level never rises, so the tank never fills, and the program must print a message such as `never` instead of dividing by a value that is 0 or below. That needs an `if`, the topic of the next module. A second follow-up: what if the tank must be checked only every `k` minutes? Then round `T` up to the next multiple of `k`, which is one more ceil: `(T + k − 1) / k × k`.

**Find the net rate, round up with `(C + net − 1) / net` in 64 bits, and print the minutes as `h:mm` with 2-digit minutes: then even the last, part-full minute is counted.**
