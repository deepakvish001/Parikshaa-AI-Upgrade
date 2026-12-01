## Problem

**A loan of `P` rupees (1 ≤ P ≤ 10^9) runs for `t` years (1 ≤ t ≤ 30) at `r` percent a year (1 ≤ r ≤ 20). Print the simple interest `P × r × t / 100`, cut down to whole rupees, and then the total `P + interest`.**

```text
Input:  12345 7 3
Output: 2592
        14937
```

Two old lessons meet here. The product `P × r × t` can pass the `int` limit, so it needs 64 bits. And the division by 100 must come **last**, or the cut throws away real money.

## Understand The Problem

**Input.** One line with 3 whole numbers: `P`, `r` and `t`. The starter has already read them into `long long` / `long`.

- Can `P` be small, like 1? **Yes.** Then the interest is often 0.
- How big is `P × r × t`? At most 10^9 × 20 × 30 = 6·10^11. That is far past 2147483647, the `int` limit, but tiny for 64 bits.
- How big is the total? At most 10^9 + 6·10^9 = 7·10^9. Even the total does not fit in `int`.

**Output.** 2 lines: the interest, then the total. Both are whole rupees.

**Process.** Multiply the 3 numbers, cut by 100, then add `P`.

> **Note:** Simple interest means the interest of each year is worked out on the same `P`. So `t` years earn exactly `t` times one year: `P × r / 100` per year, `P × r × t / 100` in all. Only the final cut drops the paise.

## Coming Up With The Solution

Let us work out a few loans by hand.

**Example 1:** `12345 7 3` → `2592` and `14937`

Why this example? It is the first sample. 12345 × 7 × 3 = 259245, and 259245 / 100 = 2592.45, cut to 2592. The total is 12345 + 2592 = 14937. If we cut first, 12345 / 100 = 123, and 123 × 21 = 2583. That is 9 rupees short.

**Example 2:** `250000000 12 15` → `450000000` and `700000000`

Why this example? It is the second sample. 250000000 × 12 × 15 = 45000000000, about 4.5·10^10. In `int` this overflows, and the program prints a wrong, odd number. In 64 bits it is exact, and the cut gives 450000000.

**Example 3:** `99 20 30` → `594` and `693`

Why this example? 99 × 600 = 59400, and 59400 / 100 = 594. But `99 / 100` is 0 in whole numbers, so the "divide first" way says the loan earns nothing at all.

**Example 4:** `1 1 1` → `0` and `1`

Why this example? It is the smallest loan. 1 × 1 × 1 / 100 is 0.01, cut to 0. The total is just `P`. It checks that we do not round up.

**Observations.**

- The order of `*` and `/` decides the answer. Multiply everything first; the cut comes once, at the end.
- The type is decided by the biggest middle value, `P × r × t`, not by the inputs. `P` alone fits in `int`, but the product does not.
- The total can be printed straight from `P + interest`. It needs no new rounding.

> **Note:** Do the size table from the lesson: `P × r` is at most 2·10^10, already past `int`. So even `P * r / 100 * t` breaks in `int`. In C++ the safe way is to keep `P`, `r` and `t` in `long long` from the start, as the starter does.

### Brute force

Follow the bank's passbook. Each year, add `P × r / 100` as an exact fraction, with the paise kept. After `t` years, cut the paise off:

```text
earned ← 0 (exact fraction)
REPEAT t times: earned ← earned + P × r / 100
interest ← whole part of earned
PRINT interest, then P + interest
```

It uses a loop, which comes in a later module, so here it is only a checker. It agrees with the formula because simple interest is the same every year.

### Optimal

```text
READ P, r, t          (64-bit)
big      ← P × r × t
interest ← big / 100       (whole-number division)
total    ← P + interest
PRINT interest
PRINT total
```

For `12345 7 3`: big = 259245, interest = 2592, total = 14937.

**A wrong turn.** `int interest = P * r * t / 100;` with `int` inputs. For the second sample, 4.5·10^10 does not fit, so the value wraps around and the printed interest is nonsense.

**Another wrong turn.** `P / 100 * r * t`. It looks the same on paper, but the cut runs first. The last 2 digits of `P` are gone before the multiply: `12345 7 3` prints 2583 instead of 2592.

## Writing The Solution

Check these before you submit:

- Are `P`, `r` and `t` (or at least the product) in 64 bits?
- Do I multiply all 3 numbers **before** dividing by 100?
- Is the total `P + interest`, not `P × r × t / 100 + P` worked out in `int`?
- Do I print 2 lines, the interest first?
- Does `250000000 12 15` print 450000000 and 700000000?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `12345 7 3`.

[[visual:simple-interest-dry-run]]

| Step | P | r | t | big | interest | total |
|---|---|---|---|---|---|---|
| read | 12345 | 7 | 3 | – | – | – |
| product | 12345 | 7 | 3 | 259245 | – | – |
| cut | 12345 | 7 | 3 | 259245 | 2592 | – |
| total | 12345 | 7 | 3 | 259245 | 2592 | 14937 |

Then 2592 and 14937 are printed. With "divide first", the table would show 123 after the first step, and the interest would be 2583.

**What is the time complexity?** O(1). Two multiplications, one division, one addition and 2 prints. The brute force is O(t), since it adds one year at a time.

**What is the space complexity?** O(1): a few 64-bit boxes.

**Interesting observations.**

- 6·10^11 is far below 2^53, so in JavaScript a plain `Number` is still exact here. The overflow trap is in C, C++ and Java.
- The interest is cut, not rounded, because the statement says so. A different bank rule ("round to the nearest rupee") would need the `+ 50` trick from `distance-time-minutes`.
- A wrong `int` answer can even be negative. If you ever see a negative interest, suspect overflow at once.

**Common mistakes.**

- Keeping the inputs in `int` and hoping the result box saves you.
- Dividing by 100 before multiplying.
- Printing the total on the same line as the interest.
- Writing `P * (r * t / 100)`, which cuts `r × t / 100` to 0 whenever `r × t` is below 100.

> **Note:** When a formula has both `*` and `/`, ask: "Is any `/` going to cut a value that I still need?" If yes, move that `/` to the end and check the size of the bigger middle value.

**Related problems.** `five-digit-reverse-padded` revises `/` and `%` on digits. `water-tank-fill-time` revises 64-bit values with a ceil division.

**Interview follow-up.** What if `P` could be up to 10^18? Then `P × r × t` could reach 6·10^20, past even 64 bits. One fix: split `P` into `P / 100` and `P % 100`. The interest is `(P / 100) × r × t + (P % 100) × r × t / 100`, and each part fits. Python has no limit, and Java has `BigInteger`.

**Multiply first in 64 bits, cut by 100 once at the end, then add the loan: that is simple interest with no rupee lost.**
