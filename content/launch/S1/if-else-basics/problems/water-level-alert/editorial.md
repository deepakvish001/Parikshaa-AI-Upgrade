## Problem

**The water level is `L` and the danger mark is `D` (both from 0 to 10^6). If `L > D`, print `ALERT` and then `L - D`. Otherwise print `SAFE` and then `D - L`. Each on its own line.**

```text
Input:  5230 5100
Output: ALERT
        130
```

In the earlier problems each branch did 1 thing. Here each branch does 2 things: it prints a word, and it prints a number. So this problem is really about **blocks**: which lines belong to the `if`, which belong to the `else`, and what the braces `{ }` do.

## Understand The Problem

**Input.** One line with 2 whole numbers, `L` and `D`. The starter has already read them into `int` variables.

- What if `L` equals `D`? The water is **at** the mark, not above it. The rule says "above", so the answer is `SAFE` with 0 centimetres left.
- Can either number be 0? **Yes.** A level of 0 means the gauge is dry. A mark at 0 is strange, but it is allowed.
- Can the second line be negative? **No.** We always subtract the smaller number from the bigger one.
- Is `int` enough? **Yes.** The gap is at most 10^6.

**Output.** Exactly 2 lines: a word, then a whole number.

**Process.** Compare `L` with `D`. If the water is above, raise the alert and say by how much. Otherwise say it is safe and how much room is left.

> **Note:** The tie `L == D` is the most important test here. The word in the statement is "above", which is `>`. If it said "at or above", it would be `>=`. One character decides the answer for the equal case.

## Coming Up With The Solution

Let us read some gauges by hand.

**Example 1:** `5230 5100` → `ALERT`, `130`

Why this example? It is the first sample. 5230 is above 5100, so the `if` block runs. Both of its lines run: the word is `ALERT`, and the gap is 5230 - 5100 = 130.

**Example 2:** `4870 5100` → `SAFE`, `230`

Why this example? It is the second sample. 4870 is below 5100, so the `else` block runs. The gap is now `D - L` = 230. If we kept `L - D` here, we would print -230.

**Example 3:** `5100 5100` → `SAFE`, `0`

Why this example? It is the tie. `5100 > 5100` is false, so the `else` block runs and prints `SAFE` and 0. A program with `>=` prints `ALERT` and 0 here: a false alarm in the middle of the night.

**Example 4:** `5101 5100` → `ALERT`, `1`

Why this example? Just 1 centimetre above. The word flips from `SAFE` to `ALERT`. Together with Example 3, it pins the boundary from both sides.

**Observations.**

- There is one condition: `L > D`.
- Each branch has 2 lines of work. Both lines must be inside that branch's braces.
- The subtraction is different in the 2 branches, so the number is never negative.

### Brute force

Ask 2 separate questions, and let `abs` fix the sign of the gap:

```text
READ L, D
IF L > D:
    PRINT "ALERT"
IF L <= D:
    PRINT "SAFE"
PRINT abs(L - D)
```

The 2 conditions are opposites, so exactly one word is printed. It works, but you have to keep 2 conditions in sync. If you change one and forget the other, both words or no word can be printed. `if`/`else` is safer, because exactly one block runs by design.

### Optimal

```text
READ L, D
IF L > D:
    word ← "ALERT"
    gap  ← L − D
ELSE:
    word ← "SAFE"
    gap  ← D − L
PRINT word
PRINT gap
```

On the first sample, `5230 > 5100` is true, so word is `ALERT` and gap is 130. On the second, the condition is false, so word is `SAFE` and gap is 5100 - 4870 = 230.

**A wrong turn: no braces.** In C++ and Java you are allowed to drop the braces when a block has 1 line. Look at this code:

```text
string word = "SAFE";
int gap = D - L;
if (L > D)
    word = "ALERT";
    gap = L - D;
```

The indentation says both lines are inside. The compiler does not read indentation. Only the line right after `if (...)` belongs to the `if`. The line `gap = L - D;` runs every time. For `4870 5100` it prints `SAFE` and then -230.

> **Note:** Always write the braces, even for 1 line. Then adding a second line later cannot break the program. This is the rule for this course.

**Another wrong turn.** `L >= D`. It passes both samples, because neither sample is a tie. It fails only on `5100 5100`. That is why the tie is in the tests.

**A small wrong turn.** Printing `D - L` in the `ALERT` branch too. Copy-paste makes this easy. The output is -130 for the first sample. If a number "can never be negative", check each branch for it.

## Writing The Solution

Check these before you submit:

- Is the condition `L > D`, not `L >= D`?
- Are both lines of each branch inside `{ }`?
- Is the gap `L - D` in the `if` block and `D - L` in the `else` block?
- Are the words `ALERT` and `SAFE` in capital letters?
- Does every input print exactly 2 lines?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `5230 5100`.

[[visual:water-alert-dry-run]]

| Step | L | D | word | gap |
|---|---|---|---|---|
| read | 5230 | 5100 | – | – |
| check | 5230 | 5100 | – | – |
| alert | 5230 | 5100 | ALERT | 130 |

Then `ALERT` and `130` are printed. The `else` block never runs for this input.

**What is the time complexity?** O(1). One comparison, one subtraction, 2 prints. The brute force is O(1) too, with 2 comparisons.

**What is the space complexity?** O(1): 2 numbers, one word and one gap.

**Interesting observations.**

- The second line is always `abs(L - D)`. The `if` decides only the word; the gap could also come from `abs`.
- The output for `L D` and `D L` has the same number but, except for a tie, opposite words.
- When `L` equals `D`, both `L - D` and `D - L` are 0, so the gap is right in either branch. Only the word can go wrong.

**Common mistakes.**

- `>=` instead of `>`, which turns the tie into an alert.
- Missing braces, so a line meant for one branch runs every time.
- The same subtraction in both branches, which prints a negative gap.
- `ALERT` and the number on the same line instead of 2 lines.

> **Note:** When a branch does more than 1 thing, test each branch once and the boundary once. Here that means an `ALERT` case, a `SAFE` case, and the tie.

**Related problems.** `bus-fare-child` uses one plain `if` to change a default value. `last-digit-same` compares 2 numbers after a small fix with `abs` and `%`.

**Interview follow-up.** How would you add a third level, `WATCH`, for water within 100 centimetres below the mark? You need a second decision after the first one. In this chapter, a nested `if` inside the `else` block can do it. The next chapter shows `else if` chains, which make it cleaner.

**Put every line of a branch inside its braces, and test the tie.**
