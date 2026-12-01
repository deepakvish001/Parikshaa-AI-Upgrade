## Problem

**A team scored `r` runs (0 ≤ r ≤ 1000) off `bl` balls (1 ≤ bl ≤ 300). Print the overs as `o.b`, then the run rate `r × 6 / bl` with exactly 2 decimals.**

```text
Input:  52 47
Output: 7.5
        6.64
```

This problem mixes 2 tools from the revision in one story. The overs need whole-number `/` and `%`, because `7.5` is really 2 whole numbers with a dot between them. The run rate needs a true decimal division and a fixed 2-decimal print. The hard part is to keep the 2 jobs apart.

## Understand The Problem

**Input.** One line with 2 whole numbers, `r` and `bl`. The starter has already read them into `int` variables.

- Can `r` be 0? **Yes.** The run rate is then `0.00`.
- Can `bl` be less than 6? **Yes.** Then there are 0 full overs, like `0.4`. The run rate still makes sense.
- Can `bl` be 0? **No.** `bl` is at least 1, so we never divide by zero.
- How big are the numbers? `r × 6` is at most 6000. Everything fits easily in `int`.

**Output.** 2 lines. Line 1 is the overs, like `7.5` or `20.0`. Line 2 is the run rate with exactly 2 digits after the point, like `6.64` or `9.00`.

**Process.** Split `bl` into full overs and extra balls. Then divide the runs by the real number of overs, which is `bl / 6` as a decimal. That is the same as `r × 6 / bl`.

> **Note:** In a score book the dot is only a separator. `7.5` overs means 7 overs and 5 balls, which is 47 balls. As a decimal, 47 balls are 7.833 overs. The 2 numbers are not the same thing, so never print `bl / 6.0` as the overs.

## Coming Up With The Solution

Let us fill the score book by hand.

**Example 1:** `52 47` → `7.5` and `6.64`

Why this example? It is the first sample. 47 / 6 = 7 and 47 % 6 = 5, so `7.5`. The run rate is 52 × 6 / 47 = 312 / 47 = 6.638… The third decimal is 8, so it rounds up to 6.64.

**Example 2:** `180 120` → `20.0` and `9.00`

Why this example? It is the second sample. The balls make exactly 20 overs, and the extra balls are 0. We must still print `.0`, so line 1 is `20.0`. The run rate is a whole number, 9, and it must still have 2 decimals.

**Example 3:** `30 4` → `0.4` and `45.00`

Why this example? There is not even 1 full over. A team that scores 30 in 4 balls is going at 45 runs per over. Any formula that divides by the full overs divides by 0 here.

**Example 4:** `7 11` → `1.5` and `3.82`

Why this example? 42 / 11 = 3.818… The run rate rounds up, so it checks that the print really rounds and does not just cut the extra digits.

**Observations.**

- Line 1 uses whole numbers only: `bl / 6` and `bl % 6`. The extra balls are always 0 to 5, so they are a single digit.
- Line 2 needs decimals. In C, C++ and Java, the cast must come before the division: `(double) r * 6 / bl`.
- `r × 6 / bl` and `r / (bl / 6.0)` are the same value. The first one is simpler and has no decimal in the bottom.

> **Note:** A value like 0.125 has a 5 in the third decimal and nothing after it. It is a rounding **tie**, and C++ and Java may round it in different ways. The tests of this problem never contain a tie: the input validator rejects them with whole numbers, and the generator moves away from them.

### Brute force

Avoid decimals completely. Work in hundredths of a run, which are whole numbers. The exact rate in hundredths is `r × 600 / bl`. To round it to the nearest, add half of `bl` before dividing:

```text
overs <- bl / 6
extra <- bl - overs * 6
h     <- (r * 600 * 2 + bl) / (2 * bl)      (whole-number division)
PRINT overs, ".", extra
PRINT h / 100, ".", h % 100 with 2 digits
```

For `52 47`: (62400 + 47) / 94 = 664, so we print `6.64`. It is exact, but it is long, so it is our checker.

### Optimal

```text
READ r, bl
overs <- bl / 6
extra <- bl % 6
rate  <- (double) r * 6 / bl
PRINT overs, ".", extra
PRINT rate with 2 decimals
```

**A wrong turn.** Printing `bl / 6.0` as the overs. For 47 balls it gives 7.83, or `7.8` with 1 decimal. A cricket fan reads `7.8` as 7 overs and 8 balls, which cannot exist. The score book needs `7.5`.

**Another wrong turn.** Run rate as `r / (bl / 6)`, with the full overs in int. For `52 47` it divides 52 by 7, not by 7.833, and prints `7.43`. For `30 4` the full overs are 0, so it divides by 0 and prints `inf`. The 5 balls of the last over are real balls, and they must count.

## Writing The Solution

Check these before you submit:

- Is line 1 made of `bl / 6`, a dot and `bl % 6`, all whole numbers?
- Is the cast **before** the division in the run rate?
- Is the run rate printed with a fixed format of exactly 2 decimals?
- Does `180 120` print `20.0` and `9.00`?
- Does `30 4` print `0.4` and `45.00`, with no `inf`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `52 47`.

[[visual:run-rate-dry-run]]

| Step | r | bl | overs | extra | rate |
|---|---|---|---|---|---|
| read | 52 | 47 | – | – | – |
| overs | 52 | 47 | 7 | – | – |
| extra | 52 | 47 | 7 | 5 | – |
| rate | 52 | 47 | 7 | 5 | 6.638… |

Then `7.5` and `6.64` are printed. The print rounds 6.638… to 2 decimals.

**What is the time complexity?** O(1). 2 whole-number operations, 1 decimal division and 2 prints. The brute force is also O(1). The space is O(1): 4 `int` boxes and 1 `double`.

**Interesting observations.**

- The same input gives 2 kinds of answer: line 1 is cut with whole numbers, line 2 is rounded with decimals. Read each output rule on its own and pick the tool for it.
- `bl % 6` is a single digit, so line 1 needs no padding. In `time-zone-convert` the minutes can be 0 to 59, and then `05` needs a leading zero.
- Python's `/` and JavaScript's `/` already keep the decimals. The fixed format still matters in every language.

**Common mistakes.**

- `bl / 6.0` printed as the overs.
- `r / (bl / 6)` with int overs, which is wrong and can divide by 0.
- `(double) (r * 6 / bl)`, which casts after the int division has cut the decimals: `6.00` instead of `6.64`.
- No fixed format, which prints `9` instead of `9.00`.

> **Note:** When a problem prints both whole numbers and decimals, test an input where the decimal answer is whole, like `180 120`. It catches a missing fixed format at once.

**Related problems.** `rice-bags-and-loose` uses the same `/` and `%` pair to split grams into bags. `electricity-bill-rupees` prints 2 decimals with whole numbers only, like our brute force.

**Interview follow-up.** How would you find the runs needed per over to chase a target `t` in the balls that are left? It is the same rate formula with new inputs: `(t - r) × 6 / (balls left)`. The care with the cast and the 2-decimal print is the same too.

**Keep the overs in whole numbers with `/` and `%`, and the run rate in decimals with a cast and a fixed 2-decimal print.**
