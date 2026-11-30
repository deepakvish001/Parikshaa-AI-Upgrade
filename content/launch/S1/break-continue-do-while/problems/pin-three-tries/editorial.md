## Problem

**Mehak's phone opens with a 4-digit PIN `p`. She gets at most 3 tries. Print `OPEN k` if try number `k` is right, or `BLOCKED` if all 3 tries are wrong. Use a `do-while` loop, because the lock always asks at least once.**

```text
Input:  4821
        4812
        4821
Output: OPEN 2
```

This is the classic shape for a `do-while` loop. The body (read a try) must run once before there is anything to check.

## Understand The Problem

**Input.** Line 1 has the right PIN `p`. Then come 1 to 3 lines with one try each. The input stops right after the right try, or after the 3rd try. So your code must never read a try that is not there.

- Can the first try be right? **Yes.** Then the answer is `OPEN 1`, and the input has only 2 lines.
- Can the same wrong PIN be typed twice? **Yes.** Each one still uses up a try.
- Can the 3rd try be right? **Yes.** Then the answer is `OPEN 3`, not `BLOCKED`.
- Is there ever a 4th try? **No.** After 3 wrong tries the lock is blocked, and the input ends.

**Output.** One line: `OPEN`, a space and the try number, or the word `BLOCKED`. Use capital letters.

> **Note:** The loop stops for 2 different reasons: the try was right, or all 3 tries are used. After the loop you must find out which one happened. Look at the last try, not at the count.

## Coming Up With The Solution

Why `do-while` here? Before the first try there is nothing to compare. With a plain `while (a != p && tries < 3)` you would have to give `a` a fake starting value, only to get into the loop the first time. A `do-while` loop removes that trick: the body runs first, and the check comes after it. Each round adds 1 to `tries` and reads one try. The loop goes on only while the try is wrong **and** some tries are left.

**Example 1:** PIN `4821`, tries `4812 4821` → `OPEN 2`

Why this example? It is the first sample. Try 1 has 2 digits swapped: it looks close, but it is wrong, and 1 try is less than 3, so the loop goes on. Try 2 is right, so the check fails and the loop stops. The input has no 3rd try, and the code does not ask for one.

**Example 2:** PIN `7305`, tries `7350 3705 7035` → `BLOCKED`

Why this example? It is the second sample. All 3 tries are wrong. After try 3 the part `tries < 3` is false, so the loop stops. The last try is not the PIN, so we print `BLOCKED`.

**Example 3:** PIN `7777`, try `7777` → `OPEN 1`

Why this example? It is the smallest input: only 2 lines. The body runs once and the check fails at once. A loop that reads a second try before checking would read past the end of the input.

**Example 4:** PIN `2580`, tries `8520 2508 2580` → `OPEN 3`

Why this example? Here both reasons to stop are true at the same time: the try is right **and** `tries` is 3. The right answer is `OPEN 3`. Code that decides by `tries == 3` prints `BLOCKED` here.

| PIN | Tries | Right on try | Rounds | Output |
|---|---|---|---|---|
| 4821 | 4812 4821 | 2 | 2 | OPEN 2 |
| 7305 | 7350 3705 7035 | none | 3 | BLOCKED |
| 7777 | 7777 | 1 | 1 | OPEN 1 |
| 2580 | 8520 2508 2580 | 3 | 3 | OPEN 3 |

**Observations.**

- The body runs at least 1 time and at most 3 times.
- The loop goes on only when both parts are true: the try is wrong, and tries are left. It stops as soon as either part is false.
- After the loop, `a == p` is the clean test for success, because the last try we read is the one that ended the loop.

### Brute force

Use no loop at all. Write the 3 tries out by hand, one `if` block each: read try 1, and if it is right print `OPEN 1`. Otherwise read try 2, and so on.

```text
READ p
READ a
IF a = p THEN PRINT "OPEN 1"
ELSE
    READ a
    IF a = p THEN PRINT "OPEN 2"
    ELSE
        READ a
        IF a = p THEN PRINT "OPEN 3"
        ELSE PRINT "BLOCKED"
```

It follows the rules word by word, and it is right. But it does not grow: a lock with 10 tries would need 10 copied blocks, and one typo in one block is hard to see.

### Optimal

```text
READ p
tries ← 0
DO:
    tries ← tries + 1
    READ a
WHILE a ≠ p AND tries < 3
IF a = p THEN PRINT "OPEN", tries
ELSE PRINT "BLOCKED"
```

> **Note:** Python has no `do-while`. Write `while True:`, put the body first, and end the body with `if a == p or tries == 3: break`. That `break` at the end plays the part of the check at the bottom. Its test is the opposite of the C++ one: C++ says when to go on, and Python says when to stop.

**A wrong turn: allowing 4 tries.** With `tries < 4` (or `tries == 4` in Python), the code reads a 4th try after 3 wrong ones. That line is not in the input. In Python, `data[4]` does not exist, and the program crashes with a Runtime Error. In C++ the failed read can even hide the bug, which is worse.

**Another wrong turn: deciding by the count.** `if (tries == 3) print BLOCKED` looks natural, but `tries` is also 3 when the 3rd try is right. Example 4 breaks it.

## Writing The Solution

Check these before you submit:

- Does `tries` start at 0, and go up by 1 in every round?
- Is the check `a != p && tries < 3`, with `&&` and not `||`?
- Is there a semicolon after `while (...)` at the end of the `do-while`?
- After the loop, do you test `a == p`, and not `tries == 3`?
- Is there a space between `OPEN` and the number?
- Do the 2 samples print `OPEN 2` and `BLOCKED`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:pin-dry-run]]

| tries | a | a == p? | tries < 3? | Go on? |
|---|---|---|---|---|
| 1 | 4812 | no | yes | yes |
| 2 | 4821 | yes | yes | no |

The loop ends with `a == p`, so we print `OPEN 2`.

**What is the time complexity?** O(1): the loop runs at most 3 rounds, whatever the PIN is. Even the brute force with copied blocks does at most 3 checks.

**What is the space complexity?** O(1): just `p`, `a` and `tries`.

**Interesting observations.**

- The number 3 appears in the loop check. If you keep it in a variable like `maxTries`, a lock with 5 tries needs a change in one place only.
- This is one of the few places where `do-while` is the natural loop. When in doubt elsewhere, `while` and `for` are the usual choices.

**Common mistakes.**

- Allowing 4 tries, so the code reads past the end of the input.
- Printing `BLOCKED` when the 3rd try is right.
- Counting only the wrong tries, so a right 2nd try prints `OPEN 1`.
- Writing `||` in the check, so the loop goes on after the right try.
- Forgetting the semicolon after `while (...)`, which does not compile.

> **Note:** For any "at most k tries" loop, test 3 cases: right on the first try, right on the last try, and never right. The last 2 are where the bugs hide.

**Related problems.** `skip-multiples-of-three` uses `continue` to skip a round. `add-until-limit` stops a loop with `break` when the next value would cross a limit, a cousin of this "stop on success or when out of tries" check.

**Interview follow-up.** The lock should now print `WRONG` and the number of tries left after each wrong try that is not the last one. Where does that print go? Inside the body, after the read, guarded by `a != p && tries < 3`: the same test as the loop check.

**Read the try inside a `do-while` loop that goes on while `a != p && tries < 3`, then decide with `a == p` after the loop: `OPEN tries` or `BLOCKED`.**
