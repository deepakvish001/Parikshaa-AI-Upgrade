## Problem

**Jayesh has the pressure log of `T` pumps (1 ≤ T ≤ 10^4). Pump `i` has `n` readings (1 ≤ n ≤ 2 × 10^5), each from 1 to 10^9. The sum of `n` over all pumps is at most 2 × 10^5. For each pump, print the position, counting from 1, of the first reading above 1000, or `0` if there is none.**

```text
Input:  3
        4
        200 1500 300 900
        3
        999 1000 1001
        2
        5 6
Output: 2
        3
        0
```

This is the most important problem of the chapter. The answer of a case can be known early, but the case is not over until all its numbers are read. Stop reading too soon, and the next case starts in the wrong place.

## Understand The Problem

**Input.** Line 1 has `T`. Each pump takes 2 lines: one with `n`, and one with its `n` readings. The starter is empty, so you read all of it.

- Is 1000 itself bad? **No.** "Above 1000" means `x > 1000`. In the second pump, 1000 is safe and 1001 is the first bad reading, at position 3.
- Can a pump have no bad reading? **Yes.** Then print `0`. Positions start at 1, so 0 can never be a real position.
- Can there be more than one bad reading? **Yes.** Only the first one counts. Later bad readings must not change the answer.
- Must we read the readings after the first bad one? **Yes.** They are still in the input. If we skip them, the next pump reads them as its own `n` and readings.

**Output.** `T` lines; line `i` is the answer for pump `i`.

> **Note:** The input is one long stream of numbers. `cin`, `scanf` and `In` do not know where one case ends. Only your loop knows: it must take exactly `n` readings for each pump, no fewer.

## Coming Up With The Solution

In the earlier `break` chapter, you could stop at the first match, because the program ended right after. Here it does not end: another pump follows. So keep the loop running for all `n` readings, and let a variable remember the answer:

- Before the readings of a pump, set `pos = 0`. It means "no bad reading seen yet".
- For reading `i` (from 1 to `n`): read `x`; if `pos == 0` and `x > 1000`, set `pos = i`.
- After the loop, print `pos`.

The test `pos == 0` makes sure only the **first** bad reading is saved. It is a flag and an answer in one box.

**Example 1:** the first sample → `2`, `3`, `0`

Why this example? It catches the main mistake. Code with `break` stops pump 1 after `200 1500`. The numbers `300 900` are left. Pump 2 then reads `n = 300` and takes `900 3 999 1000 1001 ...` as its readings, so it prints `5`, not `3`. Pump 1 itself was right, which makes the bug hard to see.

**Example 2:** `T = 2`; pump 1 is `3` readings `1001 2000 3000`, pump 2 is `1` reading `5` → `1`, `0`

Why this example? It is the second sample. All readings of pump 1 are bad, but the answer is the first, position 1. And pump 2 shows that the answer must go back to 0 for every pump: if `pos` is not reset, pump 2 prints `1` too.

**Example 3:** one pump with `4` readings `10 20 30 1001` → `4`

Why this example? The bad reading is the last one. Code that counts positions from 0 prints `3`. The position of the last reading is `n`, not `n − 1`.

| Pump | Readings | Right | `break` | 0-based |
|---|---|---|---|---|
| 1 | 200 1500 300 900 | 2 | 2 | 1 |
| 2 | 999 1000 1001 | 3 | 5 | 2 |
| 3 | 5 6 | 0 | 0 | 0 |

**Observations.**

- A `break` bug never shows on the last case, or on a case whose bad reading is its last number. Tests need a pump with readings left after the first bad one, followed by another pump.
- The answer is fixed at the first bad reading; all later work is only reading.
- Every reading is read once, so the work is the sum of `n`, plus `T`.

### Brute force

Read the input line by line instead of number by number. Then a pump's readings are one whole line, and stopping early inside that line cannot hurt the next pump. Scan the list with a `while` loop until the first reading above 1000.

```text
READ T
REPEAT T TIMES:
    READ the line with n
    READ the next line into a list
    i ← 0
    WHILE i < length AND list[i] <= 1000:
        i ← i + 1
    IF i = length THEN PRINT 0 ELSE PRINT i + 1
```

It is correct, but only because each pump is on exactly one line. If the input put the readings on many lines, it would break. It also keeps a whole pump in memory.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n
    pos ← 0
    FOR i ← 1 TO n:
        READ x                      (always, for every i)
        IF pos = 0 AND x > 1000 THEN pos ← i
    PRINT pos
```

**A wrong turn: `if (x > 1000) { pos = i; break; }`.** It is the natural code from the `break` chapter. But it leaves the rest of the pump in the input. The first sample prints `2 5 0`. On bigger inputs the next "n" can be any reading, like 900, and everything after it is garbage.

**Another wrong turn: counting from 0.** `for (int i = 0; i < n; i++)` with `pos = i` gives a 0-based position: `1` for the 2nd reading. The statement counts from 1. And 0 would then mean both "first reading" and "none", which cannot be.

> **Note:** If you really want to stop early, you must still use up the rest of the case: after the `break`, read and throw away the remaining readings. Keeping the loop with a `pos == 0` test is simpler and does the same.

## Writing The Solution

Check these before you submit:

- Is `pos` declared inside the case loop, with `= 0`?
- Does the inner loop read all `n` readings, with no `break`?
- Is the test `pos == 0 && x > 1000`, so only the first bad reading is kept?
- Do positions start at 1 (`for (int i = 1; i <= n; i++)`)?
- Did you test a pump with readings after the first bad one, followed by another pump?
- Do the samples print `2 3 0` and `1 0`, one per line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:first-fault-dry-run]]

| tc | n | Readings read | First bad at | pos printed |
|---|---|---|---|---|
| 1 | 4 | 200 1500 300 900 | 2 | 2 |
| 2 | 3 | 999 1000 1001 | 3 | 3 |
| 3 | 2 | 5 6 | none | 0 |

In pump 1 the loop keeps reading 300 and 900 after the answer is known. That is why pump 2 starts at its own `3`.

**What is the time complexity?** O(T + sum of n): each reading is read once. A `break` would not make it faster in the worst case anyway, since the bad reading can be the last one.

**What is the space complexity?** O(1): `n`, `pos`, `i` and `x` for the current pump.

**Interesting observations.**

- The bug from `break` gives no error message. The program reads wrong numbers quietly and prints wrong answers. Sometimes it even runs past the end of the input.
- With the line-by-line reading of the brute force, a `break` would be safe. That is one reason some coders read whole lines. But number-by-number reading is the normal way, so learn to finish every case.

**Common mistakes.**

- `break` inside the reading loop.
- A 0-based position.
- `pos` declared above the case loop, so after the first fault no pump can print `0` again.
- Treating 1000 as bad (`>=` in place of `>`).

> **Note:** The best hand test for this chapter: 2 cases, where the first has its answer early and more numbers after it. If case 2 comes out right, your program reads whole cases.

**Related problems.** `first-negative-position` finds a first position in one list, where `break` is fine because only one list is given. `t-cases-count-passes` reads a list per case and must also read all of it. `t-cases-max-digit-sum` is the next problem in this chapter.

**Interview follow-up.** What if you also had to print the number of bad readings of each pump? Then you need every reading anyway, so a `break` is impossible, and the "keep reading with a flag" loop is the only shape that works. Add a counter `bad`, declared next to `pos`, and add 1 to it for every `x > 1000`.

**Read every number of a case, even after its answer is known; keep the first position in `pos`, reset it to 0 for every case, and count from 1.**
