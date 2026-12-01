## Problem

**A zone letter `z` and a parcel weight `g` in grams (1 to 30000). The base charge is 40 for `A`, 60 for `B` and 90 for `C`. Add 10 rupees for every started 500 g above the first 500 g. Any other letter prints `INVALID`.**

```text
Input:  B 1200
Output: 80
```

This problem joins 3 tools from the chapter. A `switch` picks a value for a few exact letters. A `default` catches every letter that is not one of them. And an integer ceiling turns "every started 500 g" into a number. Each tool has its own classic bug: a missing `break`, a missing `default`, and rounding down where the rule says round up.

## Understand The Problem

**Input.** One line with a capital letter and a whole number. The starter has already read them into `z` (a `char`, or a 1-letter string in Python and JavaScript) and `g` (an `int`).

Let us ask the questions before writing code:

- What does a parcel of exactly 500 g pay? Only the base charge. The base covers the first 500 g.
- What does 501 g pay? Base + 10. The step from 501 g to 1000 g has started, so it is charged in full.
- What does 1000 g pay? Still base + 10. The second step starts only at 1001 g.
- What about `D`, `Q` or `Z`? They are not zones. Print `INVALID` and nothing else.

**Output.** One line: a whole number of rupees, or `INVALID`.

**Process.** Find the base charge from the letter, or stop with `INVALID`. Then count the started steps above 500 g, and add 10 rupees for each.

> **Note:** "Every started 500 g" is the same as "round up to whole steps". In maths it is the ceiling of `over / 500`. With integers, for `over >= 0`, the ceiling is `(over + 499) / 500`. You met this trick in the chapter on casting, with buses and packets.

## Coming Up With The Solution

Let us price some parcels by hand.

**Example 1:** `B 1200` → `80`

Why this example? It is the first sample. The base for `B` is 60. The parcel is 700 g over 500 g: 1 full step and 1 started step, so 2 steps. `(700 + 499) / 500` is `1199 / 500`, which is 2 in integer division. So 60 + 20 = 80. Code that rounds down gets only 1 step and prints 70.

**Example 2:** `A 501` → `50`

Why this example? It is the second sample. It is 1 g into the first extra step, and that step counts. It also tests zone `A`. If `case 'A'` has no `break`, the code falls into `case 'B'` and uses base 60.

**Example 3:** `C 1000` → `100`

Why this example? 500 g over is exactly 1 step. `(500 + 499) / 500` is `999 / 500`, which is 1. Adding 500 instead of 499 would give 2, which is 1 step too many.

**Example 4:** `Q 300` → `INVALID`

Why this example? A wrong letter. Without a `default`, the `switch` does nothing, the base stays 0, and the code prints `0`, a price for a zone that does not exist.

**Observations.**

- The letter only decides the base. The weight rule is the same for every zone.
- There are just 3 exact values for the letter. That is the clue for a `switch`.
- `over = g - 500` can be 0 or negative for light parcels. Then there is no extra, so we only compute the steps when `over > 0`.
- The largest charge is 90 + 59 × 10 = 680, so an `int` is more than enough.

### Brute force

Act it out like the counter clerk: look up the base in a small table, then cover the parcel with boxes of 500 g, one by one.

```text
READ z, g
IF z is not A, B or C: PRINT "INVALID" and stop
charge ← base of z
covered ← 500
WHILE covered < g:
    covered ← covered + 500
    charge ← charge + 10
PRINT charge
```

Each new box adds 10 rupees, so a started step is never missed. But it needs a loop, which comes later in the course, and it does up to 59 rounds for a parcel of 30000 g. It is a good checker, not the code to submit now.

### Optimal

```text
READ z, g
valid ← true
SWITCH z:
    CASE 'A': base ← 40, break
    CASE 'B': base ← 60, break
    CASE 'C': base ← 90, break
    DEFAULT: valid ← false
IF NOT valid: PRINT "INVALID" and stop
over ← g - 500
steps ← 0
IF over > 0: steps ← (over + 499) / 500
PRINT base + 10 × steps
```

In Python there is no classic `switch`, so the same choice is an `if` / `elif` ladder on `z`. The idea is the same.

**A wrong turn: a missing `break`.** If `case 'A': base = 40;` has no `break`, the computer does not stop at the end of the case. It runs straight into `case 'B'` and sets `base = 60`. Every zone `A` parcel then pays 20 rupees too much. The code compiles, and zones `B` and `C` still look right, so only a test with `A` shows it.

> **Note:** In a `switch`, a `case` is a starting point, not a box. The computer jumps to the matching `case` and keeps running down until it meets a `break` or the end. Put a `break` after every case, unless you really want 2 cases to share code.

**Another wrong turn: rounding down.** Writing `steps = over / 500` uses plain integer division, which drops the remainder. For `B 1200`, `700 / 500` is 1, and the started step of 200 g goes free.

**A third wrong turn: no `default`.** Without it, a wrong letter matches no case. The base stays at its first value, and the code prints a price instead of `INVALID`.

## Writing The Solution

Check these before you submit:

- Does every `case` end with `break`?
- Is there a `default` that marks the letter as wrong?
- Do you print `INVALID` and stop, without printing a price?
- Is the extra computed only when `over > 0`?
- Do you round up with `(over + 499) / 500`, using 499 and not 500?
- In C, does `scanf(" %c %d", ...)` have the space before `%c`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `B 1200`.

[[visual:courier-dry-run]]

| Step | z | g | base | over | steps | ans |
|---|---|---|---|---|---|---|
| read | B | 1200 | – | – | – | – |
| zone | B | 1200 | 60 | – | – | – |
| steps | B | 1200 | 60 | 700 | 2 | – |
| total | B | 1200 | 60 | 700 | 2 | 80 |

The `switch` jumps to `case 'B'` and stops at its `break`. 700 g over gives 2 started steps, and 60 + 20 = 80 is printed.

Now test the sharp spots: 500 and 501, 1000 and 1001, 1 g and 30000 g, each zone once, and 2 wrong letters. That set catches all 3 wrong turns.

**What is the time complexity?** O(1) for the `switch` and the formula: a few steps, whatever the weight. The brute force is O(g), because it adds 1 box of 500 g per round.

**What is the space complexity?** O(1): a few `int` values and 1 letter.

**Interesting observations.**

- For every `g` from 1 up, `(g - 1) / 500` gives the same number of steps as our formula, even for `g <= 500`. It is shorter, but harder to explain, so the guarded version is clearer for a reader.
- The `valid` flag keeps the 2 jobs apart: the `switch` only decides, and the `if` after it only reacts.
- Courier companies really price by started slabs. A parcel of 501 g pays for 1000 g.

**Common mistakes.**

- A missing `break`, so one zone gets another zone's base.
- No `default`, so a wrong letter gets a price.
- `over / 500`, which rounds down.
- `(over + 500) / 500`, which counts 1 step too many on exact multiples.
- Using `"A"` with double quotes in a C++ or Java `switch` on a `char`. A `char` needs `'A'`.

> **Note:** A `switch` in C++ works on whole numbers and `char` values, not on strings. In Java it also works on `String`, and in JavaScript on anything. Here `z` is a `char` in C, C++ and Java, so the cases use single quotes.

**Related problems.** `lift-capacity-check` is the plain limit check that this problem builds on. `middle-of-three` is another problem where the order of the checks decides the answer.

**Interview follow-up.** The counter now accepts small letters too, so `b 1200` must cost 80. How do you change the `switch`? Put 2 cases on the same code with no `break` between them: `case 'b': case 'B': base = 60; break;`. This is the one place where falling through on purpose is useful.

**Use a `switch` with a `break` after every case and a `default` for the rest, and turn "every started step" into `(over + 499) / 500`.**
