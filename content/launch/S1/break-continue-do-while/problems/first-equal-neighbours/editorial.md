## Problem

**Bhagyashree has `n` step counts, one per day (1 ≤ n ≤ 10^5). Print the first day `i ≥ 2` whose step count equals the step count of day `i − 1`, or `NONE` if there is no such day. Stop reading as soon as you find it.**

```text
Input:  6
        4210 3987 5120 5120 4876 4876
Output: 4
```

This is a search with `break`, like the ones in the lesson. The new part is what we compare with. In a "first negative" search, each value is checked alone. Here each value is checked against the value just before it, so the loop must remember one old value as it moves on.

## Understand The Problem

**Input.** The starter has read `n`. You read the `n` step counts yourself, one by one.

- Can `n` be 1? **Yes.** Then there is no day before day 1, so the answer is `NONE`.
- Can the same number appear on days that are not next to each other? **Yes**, and that does **not** count. In `1200 1350 1200` the 1200s are on days 1 and 3, with day 2 in between.
- Can there be many matching days? **Yes.** We want only the first one.
- Can a step count be 0? **Yes.** 0 is a real value, and `0 0` is a match.

**Output.** One line: a day number from 2 to `n`, or the word `NONE`.

> **Note:** Days are counted from 1. If your loop counts from 0, the day you print is 1 too small. Decide the counting before you write the loop, and check it on the first sample.

## Coming Up With The Solution

To compare day `i` with day `i − 1`, we need the number of day `i − 1` at the moment we read day `i`. We do not need any older number. So one variable is enough: `prev`, the number of the day before. Read day 1 into `prev` before the loop. In each round, read the new number `x`, compare, and then let `x` become the new `prev`.

**Example 1:** `4210 3987 5120 5120 4876 4876` → `4`

Why this example? It is the first sample, and it has 2 matches: days 4 and 6. The loop finds day 4 first and breaks. Without the `break`, the loop would go on and overwrite the answer with 6.

**Example 2:** `1200 1350 1200 1350 1200` → `NONE`

Why this example? It is the second sample. The value 1200 comes back 3 times, but never on 2 days in a row. A program that compares with day 1 instead of with the day before finds a "match" on day 3 and prints 3.

**Example 3:** `7 7 7 7` → `2`

Why this example? Every day matches. The first match is day 2, the smallest possible answer. It also shows that the loop may stop in its very first round.

**Example 4:** `500` with `n = 1` → `NONE`

Why this example? The loop over days 2 to `n` does not run at all, because 2 > 1. The answer stays "not found", and we print `NONE`.

| Step counts | Days compared | First match | Output |
|---|---|---|---|
| 4210 3987 5120 5120 4876 4876 | 2, 3, 4 | day 4 | 4 |
| 1200 1350 1200 1350 1200 | 2, 3, 4, 5 | none | NONE |
| 7 7 7 7 | 2 | day 2 | 2 |
| 500 | none | none | NONE |

**Observations.**

- We never need more than 2 numbers at once: the old one in `prev` and the new one in `x`.
- After a failed compare, `prev = x` must happen in that same round, or the next compare uses a stale value.
- Once we break, the rest of the input is never read. That is fine: the judge only reads what we print.

### Brute force

Store all `n` numbers. Then check every day from 2 to `n` against the day before it, write down every day that matches, and print the smallest.

```text
READ n and all n numbers into a[1..n]
matches ← empty
FOR day FROM 2 TO n:
    IF a[day] = a[day - 1] THEN add day to matches
IF matches is empty THEN PRINT "NONE" ELSE PRINT smallest of matches
```

This is a good check because it does not use `prev` or `break`, so it cannot have those bugs. But it keeps all the numbers in a list, which you will meet properly in the arrays chapter, and it always looks at every day, even when the answer is day 2.

### Optimal

```text
READ n
READ prev                  (day 1)
ans ← -1                   ("not found yet")
FOR i FROM 2 TO n:
    READ x
    IF x = prev THEN
        ans ← i
        BREAK
    prev ← x
IF ans = -1 THEN PRINT "NONE" ELSE PRINT ans
```

`ans = -1` works like a flag. It starts as "not found", it changes at the first match, and we look at it only after the loop. Because day numbers are 2 or more, -1 can never be a real answer.

**A wrong turn: comparing with day 1.** It is easy to read day 1 into a variable `first` and then write `if (x == first)`. That finds the first day equal to day 1, which is a different question. In `15 40 15 22 22 15` it stops at day 3, but the right answer is day 5.

**Another wrong turn: `prev = x` before the compare.** If you write `prev = x;` and then `if (x == prev)`, the test is always true, and every input prints 2. The order is: compare first, then move `prev`.

> **Note:** With `break`, the line `prev = x` is skipped in the round that finds the match. That is fine, because we leave the loop and never use `prev` again.

## Writing The Solution

Check these before you submit:

- Is day 1 read into `prev` before the loop?
- Does the loop go over days 2 to `n`, with the day number `i` counting from 1?
- Is the compare `x == prev`, not `x == first`?
- Is `prev = x` after the compare?
- Is there a `break` right after saving `ans`?
- Does `n = 1` print `NONE`, and does `7 7 7 7` print 2?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:stuck-counter-dry-run]]

| i | x | prev before | x == prev? | What happens |
|---|---|---|---|---|
| 2 | 3987 | 4210 | no | prev becomes 3987 |
| 3 | 5120 | 3987 | no | prev becomes 5120 |
| 4 | 5120 | 5120 | yes | ans = 4, break |

Days 5 and 6 are never read. The program prints 4.

**What is the time complexity?** O(n) in the worst case, when there is no match or the match is on the last day: we read each number once. When the match is early, `break` makes it much faster.

**What is the space complexity?** O(1): just `n`, `prev`, `x`, `i` and `ans`. We never store the whole list.

**Interesting observations.**

- The pattern "keep the previous value" shows up again and again: counting rising days, finding the longest run, spotting a change in a signal. Here it meets `break`.
- If the step counts were all different numbers, the answer would always be `NONE`. The search only finds something when a value repeats right away.

**Common mistakes.**

- Comparing with day 1 instead of the day before.
- Printing a 0-based position, which is 1 too small.
- Forgetting `break`, which prints the last match, not the first.
- Moving `prev = x` above the compare, which makes every test true.
- Starting the loop at day 1, which compares day 1 with itself or with garbage.

> **Note:** A good test for this problem has 2 or more matches, and a value that comes back on days that are not next to each other. Both samples together cover that.

**Related problems.** `digit-sum-multiple-of-ten` is another search that stops at the first hit, where each try is a whole digit loop. `next-prime-after` is a harder search: each try is itself a loop with a flag and a `break`.

**Interview follow-up.** What if the counter could get stuck for a long time, and you had to print the longest stretch of equal days in a row? Then `break` is not enough: you must look at every day, keep the length of the current stretch, and keep the best length so far.

**Keep the day before in `prev`, compare each new number with `prev`, and `break` at the first match; print that day counted from 1, or `NONE`.**
