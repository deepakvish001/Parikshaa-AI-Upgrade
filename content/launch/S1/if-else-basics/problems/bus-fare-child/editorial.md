## Problem

**A passenger of age `age` (1 ≤ age ≤ 100) gets on a bus whose full fare is `f` rupees (1 ≤ f ≤ 10^4). If `age` is below 12, print half the fare rounded up, `(f + 1) / 2`. Otherwise print `f`.**

```text
Input:  8 75
Output: 38
```

Two small skills meet here. The first is new: an `if` that changes a value only for some passengers. The second is old: rounding up with whole numbers, which you met in the ceil problems. The hard part is not the code. It is reading the words "below 12" and "rounded up" exactly.

## Understand The Problem

**Input.** One line with 2 whole numbers, `age` and `f`. The starter has already read them into `int` variables.

- Is age 12 a child here? **No.** "Below 12" means 11, 10, 9 and so on. A 12-year-old pays the full fare.
- Can `f` be odd? **Yes**, for example 75. Then the half is 37.5, and the rule says round it up to 38.
- Can `f` be 1? **Yes.** Half of 1 rounded up is 1, so a child pays 1 rupee too.
- Is `int` enough? **Yes.** `f + 1` is at most 10001.

**Output.** One whole number: the fare.

**Process.** Every passenger starts with the full fare. Only when the age is below 12, the fare is changed to half, rounded up. Then the fare is printed.

> **Note:** This is the "default value, changed by a plain `if`" shape from the lesson. Most passengers pay `f`, so `f` is the default. The `if` only handles the special case. No `else` is needed.

## Coming Up With The Solution

Let us work out some tickets by hand.

**Example 1:** `8 75` → `38`

Why this example? It is the first sample. 8 is below 12, so the child pays half. Half of 75 is 37.5, which rounds up to 38. Whole-number `75 / 2` gives 37, which is 1 rupee short.

**Example 2:** `35 120` → `120`

Why this example? It is the second sample. 35 is not below 12, so the condition is false. The `if` block is skipped and the fare stays 120.

**Example 3:** `12 100` → `100`

Why this example? This is the boundary. 12 is not below 12. A program with `age <= 12` gives 50 here, which is wrong. Every boundary rule needs a test at the exact boundary value.

**Example 4:** `11 100` → `50`

Why this example? One year younger, and the answer changes. With an even fare the half is exact: (100 + 1) / 2 = 101 / 2 = 50 in whole numbers. So the same formula works for odd and even fares.

**Observations.**

- The decision depends on one condition: `age < 12`.
- When it is true, the fare is `(f + 1) / 2`. When it is false, the fare is `f`.
- `(f + 1) / 2` is the ceil of `f / 2`, the same trick as `(s + b - 1) / b` with `b` = 2.

### Brute force

Write both branches in full, with a print in each, and build the rounded half in a more literal way:

```text
READ age, f
IF age < 12:
    half ← f / 2 + f % 2     (whole-number division)
    PRINT half
ELSE:
    PRINT f
```

`f % 2` is 1 for an odd fare and 0 for an even fare. So it adds the missing 1 rupee only when the half was cut. For 75: 37 + 1 = 38. It is correct, but it has 2 prints, and 2 prints are 2 places where a typo can hide.

### Optimal

```text
READ age, f
fare ← f
IF age < 12:
    fare ← (f + 1) / 2       (whole-number division)
PRINT fare
```

On the first sample: fare starts at 75, the condition `8 < 12` is true, and fare becomes 76 / 2 = 38. On the second: fare starts at 120, the condition `35 < 12` is false, the block is skipped, and 120 is printed.

**A wrong turn.** `age <= 12`. It reads like "up to 12", and it passes both samples. But the rule says "below 12". For `12 100` it prints 50 instead of 100. Read the words, then pick the operator: "below" is `<`, "12 or more" is `>=`.

**Another wrong turn.** `fare = f / 2`. It is fine for even fares, so a quick test with 120 looks right. But for 75 it gives 37, and the conductor loses 1 rupee on every odd ticket.

**A sneaky wrong turn.** A `;` right after the condition:

```text
if (age < 12);
{
    fare = (f + 1) / 2;
}
```

The `;` ends the `if` there. The block below is now just a block, and it runs for every passenger. So `35 120` prints 60. The code compiles, which makes it hard to see.

> **Note:** Never put `;` right after `if (...)`. The `{` must come straight after the condition. Many editors show a warning for this; read your warnings.

## Writing The Solution

Check these before you submit:

- Is the condition `age < 12`, not `age <= 12`?
- Do I round the half up with `(f + 1) / 2` (Python `//`)?
- In JavaScript, do I cut the fraction with `Math.floor`?
- Is there no `;` between `if (...)` and `{`?
- Did I test 11, 12 and an odd fare?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `8 75`.

[[visual:child-fare-dry-run]]

| Step | age | f | fare |
|---|---|---|---|
| read | 8 | 75 | – |
| start | 8 | 75 | 75 |
| half | 8 | 75 | 38 |

Then `38` is printed. On `35 120`, the step "half" would never happen: fare would stay 120 and be printed as it is.

**What is the time complexity?** O(1). One comparison, at most one division, one print. The brute force is O(1) as well.

**What is the space complexity?** O(1): 3 small `int` boxes.

**Interesting observations.**

- A child never pays more than an adult: `(f + 1) / 2` is at most `f` for every `f` of at least 1.
- For `f` = 1 both pay 1. That is the only fare where child and adult pay the same.
- The rounded-up half is also `f - f / 2`. For 75: 75 - 37 = 38. It is the same number, written another way.

**Common mistakes.**

- `<=` instead of `<` at the boundary 12.
- `f / 2`, which rounds down.
- A `;` after `if (...)`, which makes the block run for everyone.
- `=` in the condition, such as `if (age = 8)`, which assigns instead of compares.

> **Note:** For any rule with a boundary, test 3 inputs: one just inside (11), the boundary itself (12), and one far outside (35). Most `<` versus `<=` bugs show up on the boundary value.

**Related problems.** `divisible-by-k` uses `if`/`else` to choose between 2 words. `water-level-alert` prints 2 lines from one decision, and shows why braces matter.

**Interview follow-up.** What if seniors aged 60 or more also paid half? With only one condition per `if`, you can add a second plain `if (age >= 60)` after the first one. Later in S1, `||` lets you join both into one condition.

**Start with the normal value, and let one `if` change it for the special case.**
