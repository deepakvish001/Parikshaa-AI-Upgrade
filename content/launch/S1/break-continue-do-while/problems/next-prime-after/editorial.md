## Problem

**Lalremruata needs the smallest prime number bigger than the old gate code `n` (1 ≤ n ≤ 10^9). Try `m = n + 1, n + 2, ...`, test each `m` with a flag and a `break` at its first divisor, and stop the search at the first prime.**

```text
Input:  24
Output: 29
```

This is a stretch problem. In the lesson you checked if 1 number is prime: a flag, a loop over `d`, and a `break`. Now that whole check is the body of a bigger search loop, which also ends with a `break`. So there are 2 loops and 2 breaks, and the main skill is keeping them apart. Loops inside loops get a full chapter next; here we only need this one shape.

## Understand The Problem

**Input.** One whole number `n`, already read into a 64-bit box.

- Can `n` be prime itself? **Yes.** Then it does not count: the answer must be bigger. For 13 the answer is 17.
- Can `n` be 1? **Yes.** The answer is 2. Note that 1 is not prime, but our search starts at `n + 1 = 2`, so 1 is never tested.
- How far can the answer be? For `n` up to 10^9 the longest walk is 282 steps, from 436273009 to 436273291. Usually it is much shorter: near 10^9 about 1 number in 21 is prime.
- How big can the answer be? For `n = 10^9` it is 1000000007.

**Output.** One number: the new code.

> **Note:** "Bigger than `n`" means `m > n`. So the search starts at `n + 1`, not at `n`. Read the comparison word in a statement twice.

## Coming Up With The Solution

Split the job into 2 parts. **Part 1** answers "is this one `m` prime?". **Part 2** walks `m` up and asks part 1 each time.

For part 1, we try `d = 2, 3, 4, ...` while `d × d ≤ m`. If `m` has a divisor bigger than its square root, it also has a partner divisor smaller than the square root, so we would have found that one already. If no `d` divides `m`, `m` is prime.

**Example 1:** `24` → `29`

Why this example? It is the first sample. The walk meets 4 composites: 25, 26, 27, 28. Look at 25: `d = 2, 3, 4` do not divide it, and `d = 5` does, with `5 × 5 = 25`. If the loop used `d × d < m`, it would stop before 5 and call 25 prime.

**Example 2:** `13` → `17`

Why this example? It is the second sample, and `n` is prime. A search that starts at `m = n` prints 13, which is not bigger than the old code.

**Example 3:** `1` → `2`

Why this example? The smallest input. For `m = 2` the inner loop does not run at all, because `2 × 2 = 4 > 2`. The flag stays true, and 2 is prime. That is correct, and it needs no special case.

**Example 4:** `360` → `367`

Why this example? The walk is 361, 362, ..., 367: 6 composites first. If the flag is set to true only once, before the outer loop, then 361 sets it to false, and it never becomes true again. The program walks on for ever.

| n | Numbers tried | First divisor of each composite | Answer |
|---|---|---|---|
| 24 | 25, 26, 27, 28, 29 | 5, 2, 3, 2 | 29 |
| 13 | 14, 15, 16, 17 | 2, 3, 2 | 17 |
| 1 | 2 | none | 2 |
| 360 | 361 to 367 | 19, 2, 3, 2, 5, 2 | 367 |

**Observations.**

- Most composite numbers have a tiny divisor. Even numbers stop at `d = 2`, many others at 3 or 5. So the inner loop is usually short, and the full √m only runs for the prime at the end.
- The 2 breaks do different jobs. The inner one says "this `m` is not prime, stop testing it". The outer one says "this `m` is prime, stop the search".
- The flag must describe the current `m` only. So it is set at the start of each new `m`.

### Brute force

Walk `m` up from `n + 1`. For each `m`, check every `d` from 2 up to the whole square root of `m`, without stopping early, and see if any of them divides `m`.

```text
READ n
m ← n + 1
WHILE some d from 2 to isqrt(m) divides m:
    m ← m + 1
PRINT m
```

This is the definition, written plainly. Our Python brute check does it with `any(...)`, so it has no flag and no `break` to get wrong. But for every composite `m` it may still look at many `d`s, and in C or Java you would have to write that "some `d` divides" part as a loop anyway, which brings us back to the flag.

### Optimal

```text
READ n
m ← n + 1
LOOP FOREVER:
    isPrime ← true                  (reset for this m)
    FOR d FROM 2 WHILE d × d ≤ m:
        IF m MOD d = 0 THEN
            isPrime ← false
            BREAK                   (leaves only the d loop)
    IF isPrime THEN BREAK           (leaves the m loop)
    m ← m + 1
PRINT m
```

Read the 2 `BREAK` lines slowly. The first one is inside the `d` loop, so it leaves only the `d` loop. The program then goes on at the line `IF isPrime`, still inside the `m` loop. The second one is in the `m` loop, so it ends the search.

**A wrong turn: one break for both loops.** A beginner may hope the inner `break` ends the whole search. It does not. That is why we need the flag: it carries the result of the inner loop out to the outer loop.

**Another wrong turn: the flag above the outer loop.** If `isPrime = true` is written once, above `LOOP FOREVER`, the first composite sets it to false, and no line ever sets it back. Every later `m` looks "not prime", the loop never ends, and the judge says Time Limit Exceeded.

> **Note:** A flag that belongs to one try must be set at the start of that try. Ask: "is this flag about the whole program, or about this one `m`?" Here it is about this one `m`.

## Writing The Solution

Check these before you submit:

- Does `m` start at `n + 1`?
- Is `isPrime = true` inside the outer loop, as its first line?
- Does the `d` loop start at 2 and use `d * d <= m`, with `<=`?
- After a divisor, do you set the flag to false **and** `break`?
- After the `d` loop, does a true flag `break` the outer loop?
- Do `24`, `13` and `1` print 29, 17 and 2?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `24`.

[[visual:next-prime-dry-run]]

| m | d tried | First divisor | isPrime | What happens |
|---|---|---|---|---|
| 25 | 2, 3, 4, 5 | 5 | false | m becomes 26 |
| 26 | 2 | 2 | false | m becomes 27 |
| 27 | 2, 3 | 3 | false | m becomes 28 |
| 28 | 2 | 2 | false | m becomes 29 |
| 29 | 2, 3, 4, 5 | none | true | outer break |

The program prints 29.

**What is the time complexity?** If the walk has `g` steps, it is at most O(g × √m). In practice most composites stop after a few `d`s, so the cost is close to 1 full prime test: about 31623 tries of `d` near 10^9. That is very fast.

**What is the space complexity?** O(1): just `n`, `m`, `d` and the flag.

**Interesting observations.**

- 999002449 is 31607 × 31607. With `d * d < m`, the loop stops at `d = 31606` and calls it prime. Squares of primes are exactly the numbers that the `<` mistake gets wrong.
- Gaps between primes grow slowly. Below 10^9 the largest gap is 282, so the outer loop is short even in the worst case.

**Common mistakes.**

- Setting the flag once, above the outer loop, so the search never ends.
- Starting at `m = n`, so a prime `n` is printed back.
- Writing `d * d < m`, so 25, 49, 121 look prime.
- Thinking the inner `break` ends the search too.
- Starting `d` at 1, which divides every number, so nothing looks prime.

> **Note:** Test each part alone. First check that your prime test says the right thing for 2, 9, 25, 29 and 97. Then wrap the search loop around it.

**Related problems.** `prime-check-flag` is part 1 of this problem on its own. `first-equal-neighbours` is a simpler search with 1 loop and 1 `break`. `goldbach-smallest-pair` uses the same prime test 2 times in every round of its search.

**Interview follow-up.** How would you find the largest prime smaller than `n` instead? Walk `m` down from `n − 1`, with the same reset flag and the same 2 breaks, and stop if `m` reaches 1. Think about what to print when `n` is 2 or less.

**Reset the flag for every `m`, let the inner `break` end only the divisor loop, and `break` the outer loop at the first `m > n` whose flag stays true.**
