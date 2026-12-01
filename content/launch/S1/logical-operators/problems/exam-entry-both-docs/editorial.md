## Problem

**2 flags, `a` (admit card) and `p` (photo ID), are each 0 or 1. Print `ALLOWED` if both are 1. Otherwise print `NOT ALLOWED`.**

```text
Input:  1 1
Output: ALLOWED
```

In the if-else chapter, every decision used one comparison. Here the rule has 2 parts, and **both** must hold. This is the first and simplest use of `&&`, the AND operator. The problem is small on purpose. The goal is to feel, in your hands, why "both" means `&&` and not `||`.

## Understand The Problem

**Input.** One line with 2 whole numbers, `a` and `p`. The starter has already read them into `int` variables.

- Can a flag be 2, or -1? **No.** Each flag is 0 or 1. Nothing else.
- How many different inputs are there? **Only 4:** `0 0`, `0 1`, `1 0`, `1 1`. You can test every one of them by hand.
- What if both flags are 0? The student has no paper. That is `NOT ALLOWED`.
- Does the order of the papers matter? **No.** The admit card and the photo ID are equally needed.

**Output.** Exactly 1 line: `ALLOWED` or `NOT ALLOWED`. Note the space inside `NOT ALLOWED`.

**Process.** Ask 2 small questions: is `a` equal to 1? Is `p` equal to 1? Join the answers with AND. If the joined answer is true, the student enters.

> **Note:** With only 4 possible inputs, you can write the whole truth table. When a problem is this small, do it. A truth table catches an `||` written where `&&` was meant, before any judge does.

## Coming Up With The Solution

Let us stand at the gate with Nusrat and check some students.

**Example 1:** `1 1` → `ALLOWED`

Why this example? It is the first sample. `a == 1` is true and `p == 1` is true. AND of true and true is true. It is the only input that lets a student in.

**Example 2:** `1 0` → `NOT ALLOWED`

Why this example? It is the second sample. The admit card is there, but the photo ID is not. `a == 1` is true, `p == 1` is false. AND needs both, so the result is false. A program with `||` would print `ALLOWED` here. That is the main trap.

**Example 3:** `0 1` → `NOT ALLOWED`

Why this example? It is the mirror of Example 2. The photo ID is there, but the admit card is missing. Testing both mirrors makes sure your code does not treat the 2 flags differently by mistake.

**Example 4:** `0 0` → `NOT ALLOWED`

Why this example? Both flags are equal, but both are 0. A tempting shortcut is "both the same", written `a == p`. That shortcut lets this student in with no papers at all.

Here is the full truth table:

| a | p | a == 1 | p == 1 | a == 1 && p == 1 | print |
|---|---|---|---|---|---|
| 0 | 0 | false | false | false | NOT ALLOWED |
| 0 | 1 | false | true | false | NOT ALLOWED |
| 1 | 0 | true | false | false | NOT ALLOWED |
| 1 | 1 | true | true | true | ALLOWED |

**Observations.**

- Only 1 row out of 4 is true. That is the shape of AND: it is true in exactly 1 row.
- OR would be true in 3 rows out of 4. So `||` would let 3 kinds of students in.
- The word "both" in the rule is the signal for `&&`.

### Brute force

Count the papers. A student needs 2 out of 2:

```text
READ a, p
shown ← a + p
IF shown = 2:
    PRINT "ALLOWED"
ELSE:
    PRINT "NOT ALLOWED"
```

This works only because each flag is exactly 0 or 1. If the input ever said 2 for "showed 2 admit cards", the count would lie. It also hides the rule. A reader sees "sum is 2", not "admit card and photo ID". The logical version says the rule in the same words as the statement.

### Optimal

```text
READ a, p
IF a = 1 AND p = 1:
    word ← "ALLOWED"
ELSE:
    word ← "NOT ALLOWED"
PRINT word
```

On the first sample, both comparisons are true, so `word` is `ALLOWED`. On the second, `p == 1` is false. AND stops there, and the `else` block sets `word` to `NOT ALLOWED`.

**A wrong turn: `||` instead of `&&`.** Look at this:

```text
if (a == 1 || p == 1)
```

It reads like "admit card or photo ID". It passes the first sample. On the second sample, `1 0`, it prints `ALLOWED`. The rule said both. Read "both", "all" and "and also" as AND. Read "either", "any" and "at least one" as OR.

> **Note:** Short-circuit helps you trace AND. In `a == 1 && p == 1`, if `a == 1` is false, the right side is not checked at all. The answer is already false. For OR it is the other way: one true side ends the check.

**Another wrong turn: `a == p`.** It is true for `1 1`, false for `1 0` and `0 1`. It looks perfect on 3 inputs. On `0 0` it is true, and a student with no papers walks in. "Both the same" is not "both 1".

**A small wrong turn: swapped words.** The condition is right, but `NOT ALLOWED` is in the `if` block and `ALLOWED` in the `else` block. This is easy to do when you think "if something is missing" while you type the condition for "nothing is missing". Say the condition aloud before you fill each block.

## Writing The Solution

Check these before you submit:

- Is the operator `&&` (or `and` in Python), not `||`?
- Is each side a full comparison: `a == 1 && p == 1`, not `a == 1 && p`?
- Is `ALLOWED` in the `if` block and `NOT ALLOWED` in the `else` block?
- Is there exactly 1 space in `NOT ALLOWED`, and are both words in capital letters?
- Did you try all 4 inputs?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `1 1`.

[[visual:exam-entry-dry-run]]

| Step | a | p | word |
|---|---|---|---|
| read | 1 | 1 | – |
| check | 1 | 1 | – |
| allow | 1 | 1 | ALLOWED |

Then `ALLOWED` is printed. The `else` block never runs for this input.

**What is the time complexity?** O(1). At most 2 comparisons and 1 print. The brute force is O(1) too: one addition and one comparison.

**What is the space complexity?** O(1): 2 flags and one word.

**Interesting observations.**

- In C++, `if (a && p)` also works, because C++ treats 1 as true and 0 as false. Java does not allow it: an `int` is not a `boolean` there. Write `a == 1 && p == 1` in both.
- The opposite rule, "turn the student back", is `a == 0 || p == 0`. That is De Morgan: NOT of an AND becomes an OR of the NOTs.
- With 2 flags there are 4 inputs. With 3 flags there would be 8. A truth table doubles with every flag.

**Common mistakes.**

- `||` instead of `&&`, which lets in a student with one paper.
- `a == p`, which lets in a student with none.
- The 2 words in the wrong branches.
- `NOTALLOWED` or `Not Allowed`: the judge compares the words exactly.

> **Note:** For a rule with 2 flags, the tests should cover all 4 inputs. Here the tests repeat some inputs on purpose. Each one is there to catch a different wrong program.

**Related problems.** `weekend-or-holiday` is the OR twin of this problem: one true part is enough there. `in-range-inclusive` uses `&&` to join 2 comparisons on one number.

**Interview follow-up.** The centre adds a third rule: the student must not carry a phone (`m` is 1 if a phone was found). How does the condition change? It becomes `a == 1 && p == 1 && m == 0`. AND chains cleanly: every part must hold. With short-circuit, the check stops at the first part that fails.

**"Both" means `&&`, and a truth table of 4 rows proves it.**
