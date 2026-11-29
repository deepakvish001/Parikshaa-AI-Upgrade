## Problem

**Marks `m` (0 to 100), family income `y` (0 to 10^7) and a sports flag `s` (0 or 1). Print `ELIGIBLE` if `(m >= 85 && y <= 250000) || (s == 1 && m >= 60)`, otherwise print `NOT ELIGIBLE`.**

```text
Input:  91 180000 0
Output: ELIGIBLE
```

In the last problem, every check had to be true. Here there are **2 ways to pass**, and each way has its own 2 checks. So we mix `&&` and `||` in one condition. When you mix them, the question is always the same: which parts belong together? The brackets answer it.

## Understand The Problem

**Input.** One line with 3 whole numbers. The starter has already read them into `int` variables `m`, `y` and `s`.

- What does "at least 85" mean? 85 or more, so `m >= 85`. A student with exactly 85 passes this part.
- What does "at most 250000" mean? 250000 or less, so `y <= 250000`.
- Can a student pass both ways? **Yes.** Say `95 100000 1`. That is fine: `||` is true when at least one side is true, and also when both are.
- Does the sports path care about income? **No.** A state player with marks 60 or more passes, even with a high income.
- Is `int` enough? **Yes.** The biggest value is 10^7.

**Output.** One line: `ELIGIBLE`, or the 2 words `NOT ELIGIBLE` with one space.

**Process.** Check the merit path. Check the sports path. If either one is true, the student is eligible.

> **Note:** Read the rule for its joining words. Inside each path the word is "and", so `&&`. Between the 2 paths the word is "either ... or", so `||`. Each path is one group, and a group gets its own brackets.

## Coming Up With The Solution

Let us check some forms by hand.

**Example 1:** `91 180000 0` → `ELIGIBLE`

Why this example? It is the first sample. 91 >= 85 is true and 180000 <= 250000 is true, so the merit path is true. The `||` is already true, so the sports path does not matter. With short-circuit, it is not even checked.

**Example 2:** `88 300000 0` → `NOT ELIGIBLE`

Why this example? It is the second sample. The marks are good, but 300000 is over the limit, so the merit path is false. The flag is 0, so the sports path is false too. Both sides of `||` are false.

**Example 3:** `70 500000 1` → `ELIGIBLE`

Why this example? Only the sports path works here. 70 is below 85, and the income is high, so merit is false. But `s == 1` is true and 70 >= 60 is true. This is the input that catches brackets in the wrong place.

**Example 4:** `85 250000 0` → `ELIGIBLE`

Why this example? Both numbers sit exactly on their limits. "At least 85" includes 85, and "at most 250000" includes 250000. A program with `>` instead of `>=` prints `NOT ELIGIBLE` here.

**Observations.**

- The rule has 2 groups joined by `||`. Each group has 2 checks joined by `&&`.
- The marks appear in both groups, with different limits: 85 for merit, 60 for sports.
- Every limit includes its own number, so we use `>=` and `<=`.

### Brute force

You can solve it with no `&&` or `||` at all, using nested `if`s from the last chapter:

```text
READ m, y, s
merit ← false
IF m >= 85:
    IF y <= 250000:
        merit ← true
sports ← false
IF s == 1:
    IF m >= 60:
        sports ← true
answer ← "NOT ELIGIBLE"
IF merit: answer ← "ELIGIBLE"
IF sports: answer ← "ELIGIBLE"
PRINT answer
```

A nested `if` is an "and": the inner check runs only when the outer one is true. 2 separate `if`s that set the same answer act as an "or". It works, but it takes 12 lines to say one sentence.

### Optimal

Write each path as one group, and join the groups:

```text
READ m, y, s
merit  ← (m >= 85) AND (y <= 250000)
sports ← (s == 1) AND (m >= 60)
IF merit OR sports:
    PRINT "ELIGIBLE"
ELSE:
    PRINT "NOT ELIGIBLE"
```

In one line of C++ or Java it is `if ((m >= 85 && y <= 250000) || (s == 1 && m >= 60))`. On the first sample, merit is true, so we print `ELIGIBLE`. On the second, both are false, so we print `NOT ELIGIBLE`.

> **Note:** `&&` goes before `||`, so the line works even without the inner brackets. Write them anyway. They cost nothing, and they show the reader, and you a week later, exactly what you meant.

**A wrong turn: brackets in the wrong place.** Someone reads the rule fast and writes:

```text
m >= 85 && (y <= 250000 || s == 1) && m >= 60
```

Now the bracket groups the income with the sports flag. The whole line needs `m >= 85` first, so a sports student with 70 marks fails. For `70 500000 1` it prints `NOT ELIGIBLE`. Both samples still pass, because neither one uses the sports path. Brackets do not only make code look neat. They change what it means.

**Another wrong turn: `>` for "at least".** `m > 85` leaves out 85 itself. The form `85 100000 0` comes out `NOT ELIGIBLE`. The same slip on 60 rejects `60 400000 1`.

**A small wrong turn.** `(m >= 85 && y <= 250000) || s == 1`. The sports path lost its marks check, so a state player with 40 marks gets the scholarship.

## Writing The Solution

Check these before you submit:

- Is each path inside its own brackets?
- Are the 2 checks inside a path joined with `&&`, and the 2 paths joined with `||`?
- Is every limit `>=` or `<=`, since each one includes its own number?
- Does the sports path check `m >= 60`?
- Do you print `NOT ELIGIBLE` with exactly one space?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `91 180000 0`.

[[visual:scholarship-dry-run]]

| Step | m | y | s | merit | sports |
|---|---|---|---|---|---|
| read | 91 | 180000 | 0 | – | – |
| merit | 91 | 180000 | 0 | true | – |
| sports | 91 | 180000 | 0 | true | false |

Then `merit || sports` is true, and `ELIGIBLE` is printed.

**What is the time complexity?** O(1). At most 4 comparisons. The brute force is O(1) too.

**What is the space complexity?** O(1): 3 numbers and 2 flags.

**Interesting observations.**

- Naming the 2 parts `merit` and `sports` makes the final `if` read like the rule itself.
- If the trust adds a third path, you add one more `|| (...)` group. Nothing else changes.
- Short-circuit means a merit student never has the sports part checked. That is fine here, because the checks have no side effects.

**Common mistakes.**

- Brackets that group the wrong checks, like `m >= 85 && (y <= 250000 || s == 1)`.
- `>` or `<` where the rule says "at least" or "at most".
- Forgetting one check inside a path, such as the 60 marks for sports.
- Printing `NOTELIGIBLE` or `Not Eligible`.

> **Note:** For an "or" of groups, test each group alone: one input where only merit is true, one where only sports is true, one where both are, and one where neither is. Then test each limit at its exact number.

**Related problems.** `triangle-valid-sides` needs all its checks with one long `&&`. `outside-range-not` flips a whole group with `!`.

**Interview follow-up.** The trust wants to print which path the student used: `MERIT`, `SPORTS` or `BOTH`. You already have the 2 flags. With nested `if`s on `merit` and `sports` you can print the right word. The `else if` chain in the next chapter makes it shorter.

**One bracket for each path, `&&` inside, `||` between.**
