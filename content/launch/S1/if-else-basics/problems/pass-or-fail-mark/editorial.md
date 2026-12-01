## Problem

**A child's quiz mark is `m` (0 ≤ m ≤ 100). Print `PASS` if `m` is 33 or more, otherwise print `FAIL`.**

```text
Input:  72
Output: PASS
```

The code is short: one condition and two prints. The real lesson is the **boundary**. The words "33 or more" decide one character in your code, `>` or `>=`, and that one character decides what happens to a child who scores exactly 33.

## Understand The Problem

**Input.** One line with 1 whole number `m`. The starter has already read it into an `int`.

- Can `m` be 0? **Yes.** A child may answer nothing right.
- Can `m` be 100? **Yes**, full marks.
- Can `m` be exactly 33? **Yes**, and that child **passes**. The statement says so twice.
- Are there decimals? **No.** Marks are whole numbers.

**Output.** One word on one line: `PASS` or `FAIL`, in capital letters.

**Process.** Compare `m` with 33. If `m` is 33 or more, the child gets the badge. If `m` is 32 or less, the child does not.

> **Note:** Turn each phrase of the statement into an operator before you write code. "33 or more" and "at least 33" mean `m >= 33`. "More than 33" means `m > 33`. "Less than 33" means `m < 33`. They differ only at 33 itself.

## Coming Up With The Solution

Let us mark some answer sheets by hand.

**Example 1:** `72` → `PASS`

Why this example? It is the first sample, and clearly above the pass mark. Any sensible test, `m > 33` or `m >= 33`, says PASS here. So it cannot tell a right program from a wrong one.

**Example 2:** `32` → `FAIL`

Why this example? It is the second sample, and 1 mark below 33. It shows the `else` path. Again both `>` and `>=` give FAIL here.

**Example 3:** `33` → `PASS`

Why this example? This is the boundary, and the only mark where `>` and `>=` disagree. `33 >= 33` is true, but `33 > 33` is false. A child who worked for exactly 33 marks must get the badge.

**Example 4:** `0` → `FAIL`

Why this example? It is the smallest mark. It checks that nothing strange happens at the bottom of the range.

**Observations.**

- The marks split into 2 groups: 0 to 32 fail, and 33 to 100 pass. One comparison with 33 tells us the group.
- The 2 samples are both far from the edge of their group. They do not test the boundary. You must add that test yourself.
- There are 68 passing marks (33 to 100) and 33 failing marks (0 to 32), 101 marks in all.

### Brute force

List every passing mark, and check whether `m` is in the list.

```text
passing ← [33, 34, 35, ..., 100]
READ m
IF m is in passing:
    PRINT PASS
ELSE:
    PRINT FAIL
```

This is correct, and it makes the boundary very visible: the list starts at 33. But it builds a list of 68 numbers to answer a question that one comparison answers. If the pass mark changed to 40, you would have to rebuild the list.

### Optimal

```text
READ m
IF m >= 33:
    result ← PASS
ELSE:
    result ← FAIL
PRINT result
```

For `72`, the condition `72 >= 33` is true, so `result` becomes `PASS`. For `32`, `32 >= 33` is false, so the `else` block runs and `result` becomes `FAIL`. Exactly one of the 2 blocks runs.

**A wrong turn.** `if (m > 33)`. It feels natural, because "passing" sounds like "going above the pass mark". It gives PASS for 72 and FAIL for 32, so it passes both samples. But for 33 it prints FAIL, and a child who reached the pass mark goes home without a badge. The bug lives at exactly one input, which is why the samples did not show it.

**Another wrong turn.** The condition flipped but the words not: `if (m < 33)` print `PASS`, `else` print `FAIL`. Now every child gets the opposite answer. If you flip a condition, you must also swap the 2 blocks. The right flipped form is `if (m < 33)` print `FAIL`, `else` print `PASS`.

> **Note:** `m >= 33` and `!(m < 33)` mean the same thing, but we have not met `!` yet. For now, write the condition so that it reads like the rule: "if the mark is at least 33, pass".

## Writing The Solution

Check these before you submit:

- Is my condition `m >= 33`, with `>=`, not `>`?
- Does the `if` block print `PASS` and the `else` block print `FAIL`?
- Did I use `==`, `>=` and `<` correctly, with no `=` alone inside the condition?
- Did I test 33 itself, plus one mark on each side?
- Are both words in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `72`.

[[visual:pass-fail-dry-run]]

| Input m | `m >= 33` | Block that runs | Output |
|---|---|---|---|
| 72 | true | if | PASS |
| 33 | true | if | PASS |
| 32 | false | else | FAIL |

The table is the key habit of this chapter: **test 3 inputs**, one clearly on each side and one exactly on the boundary. The middle row is the one that catches `>`.

**What is the time complexity?** O(1). One comparison and one print, whatever the mark is. The brute force builds a list of 68 marks; that is still a fixed amount of work, but it is wasted work.

**What is the space complexity?** O(1): one `int` and one short word.

**Interesting observations.**

- The same shape answers "is this child old enough?", "is the order big enough?" and "is the bag too heavy?". Only the number and the operator change.
- If the pass mark were not fixed but read from the input, say `p`, the code would be `m >= p`. Nothing else changes.
- A boundary of 33 has 2 neighbours that matter: 32 and 33. Test both, and you have tested the operator.

**Common mistakes.**

- `>` instead of `>=`, which fails a child with exactly 33.
- Flipping the condition without swapping the blocks.
- A `;` right after `if (m >= 33)`. That ends the `if` there, and the block below it runs for every child.
- Printing `Pass` or `pass`. The judge wants `PASS`, exactly.

> **Note:** A program that passes both samples is not yet a correct program. The samples here are 72 and 32. Neither touches the boundary, so add 33 to your own tests every time.

**Related problems.** `even-or-odd-token` makes a 2-way choice with a remainder instead of a comparison. `voter-eligibility` has the same `>=` trap with the age 18, and adds exact sentences to print.

**Interview follow-up.** Suppose the school changes the rule: 33 or more is `PASS`, but 90 or more is `DISTINCTION`. How would you write it with only `if` and `else`? One way: test `m >= 90` first; in its `else` block, put a second `if-else` on `m >= 33`. An `if` inside an `else` is allowed. In the next chapters you will write the same idea with `else if`.

**Turn "33 or more" into `m >= 33`, and always test the boundary mark itself.**
