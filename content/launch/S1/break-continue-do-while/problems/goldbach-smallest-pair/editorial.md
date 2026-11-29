## Problem

**Damodar has an even number `n` of saplings (4 ≤ n ≤ 10^6). Print 2 primes `p ≤ q` with `p + q = n` and the smallest possible `p`. Try `p = 2, 3, ...`, test `p` and `n − p` for being prime, and stop at the first pair that works.**

```text
Input:  28
Output: 5 23
```

This is the hardest search in the chapter. Each round of the outer loop runs a prime test on `p`, and maybe a second one on `q`. Each test has its own flag and its own `break`. Then the outer loop needs a `break` of its own. Counting them: up to 3 breaks in 3 different loops. A loop inside a loop is fine here; nested loops are formally the next chapter.

## Understand The Problem

**Input.** One even whole number `n`, already read for you.

- Can `p` and `q` be the same? **Yes.** For 4 the answer is `2 2`, and for 6 it is `3 3`.
- Why `p ≤ n / 2`? Because `p ≤ q` and `p + q = n`, so `2p ≤ n`. Past `n / 2`, every pair is just an earlier pair turned around.
- Does a pair always exist? For every even `n` from 4 to 10^6, **yes**. (That every even number above 2 works is a famous guess called Goldbach's conjecture. Nobody has proved it, but it has been checked far past 10^6.)
- How far does the search go? Never past `p = 523`, which is needed for `n = 503222`. For most `n` the answer `p` is below 20.

**Output.** One line: `p`, a space, `q`.

> **Note:** "Smallest `p`" decides which pair to print. For 28 both `5 23` and `11 17` are prime pairs, but only `5 23` is accepted, because the search reaches 5 first.

## Coming Up With The Solution

The search loop walks `p` up from 2. For each `p` we ask 2 questions: is `p` prime, and is `q = n − p` prime? The first `p` where both answers are yes is the answer, because we go up in order.

Each question is the prime test from the lesson: set a flag to true, try `d = 2, 3, ...` while `d × d` is at most the number, and if `d` divides it, set the flag to false and `break`.

**Example 1:** `28` → `5 23`

Why this example? It is the first sample, and each kind of round shows up. For `p = 2` and `p = 3`, `p` is prime but `q` (26 and 25) is not. For `p = 4`, `p` itself is not prime, so we `continue` without testing `q`. For `p = 5`, both pass, and we break.

**Example 2:** `4` → `2 2`

Why this example? It is the second sample. The loop runs only for `p = 2`, because `4 / 2 = 2`. It shows that `p` and `q` may be equal, so the loop must go up to `n / 2` with `<=`.

**Example 3:** `12` → `5 7`

Why this example? At `p = 3` we get `q = 9 = 3 × 3`. A prime test that uses `d × d < 9` never tries `d = 3`, calls 9 prime, and prints `3 9`.

**Example 4:** `100` → `3 97`

Why this example? 100 has 6 prime pairs: 3 97, 11 89, 17 83, 29 71, 41 59 and 47 53. A program with breaks only inside the prime tests prints all 6 lines.

| n | p tried | Why each earlier p failed | Answer |
|---|---|---|---|
| 28 | 2, 3, 4, 5 | 26 not prime, 25 not prime, 4 not prime | 5 23 |
| 4 | 2 | none | 2 2 |
| 12 | 2, 3, 4, 5 | 10 not prime, 9 not prime, 4 not prime | 5 7 |
| 100 | 2, 3 | 98 not prime | 3 97 |

**Observations.**

- When `p` is not prime, testing `q` is wasted work. `continue` skips it in 1 word.
- The `break` inside a prime test is about that test only. It cannot stop the search, so the outer loop needs its own `break`.
- Both flags describe the current `p` only, so both are set to true again in each round.

### Brute force

Mark every number from 0 to `n` as prime or not with a sieve: start with all marked "prime", and for each prime `i` cross out `i × i`, `i × i + i`, and so on. Then check each `p` from 2 to `n / 2` and keep the first pair.

```text
READ n
mark 0 and 1 as not prime, all others as prime
FOR i FROM 2 TO n:
    IF i is marked prime THEN cross out i*i, i*i + i, ... up to n
FOR p FROM 2 TO n / 2:
    IF p and n - p are marked prime and no pair kept yet THEN keep (p, n - p)
PRINT the kept pair
```

This is a good check, because it decides "prime" in a completely different way, with no trial division, flag or `break`. But it needs a list of `n + 1` marks. Lists come in the arrays chapter, and for this problem they are not needed.

### Optimal

```text
READ n
FOR p FROM 2 TO n / 2:
    q ← n - p
    pPrime ← true
    FOR d FROM 2 WHILE d × d ≤ p:
        IF p MOD d = 0 THEN pPrime ← false, BREAK      (leaves the d loop)
    IF NOT pPrime THEN CONTINUE                        (next p)
    qPrime ← true
    FOR d FROM 2 WHILE d × d ≤ q:
        IF q MOD d = 0 THEN qPrime ← false, BREAK      (leaves the d loop)
    IF qPrime THEN BREAK                               (leaves the p loop)
PRINT p, q
```

In C, C++, Java and JavaScript, declare `p` and `q` before the `for` loop, so they still hold the answer after the `break`.

**A wrong turn: no outer break.** It is easy to think "I already wrote `break`" and stop. But both of those breaks are inside `d` loops. The `p` loop keeps going, and every later pair is printed too. For 28 you get 2 lines: `5 23` and `11 17`.

**Another wrong turn: letting `p` go past `n / 2`.** If the outer loop runs to `n − 2` and also has no outer break, the pairs come out 2 times, once each way round: `5 23` and later `23 5`. The bound `n / 2` keeps `p ≤ q`.

> **Note:** Write the prime test once, check it on 2, 9, 25 and 23, and then copy it for `q` with the names changed. Without functions (a later chapter), a careful copy is the cleanest way.

## Writing The Solution

Check these before you submit:

- Does `p` start at 2 and stop at `n / 2`, with `<=`?
- Are `pPrime` and `qPrime` set to true inside the `p` loop?
- Do both prime tests use `d * d <= x`, with `<=`?
- Is there a `continue` when `p` is not prime?
- Is there a `break` for the `p` loop when both flags are true?
- Do `28`, `4` and `12` print `5 23`, `2 2` and `5 7`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `28`.

[[visual:goldbach-dry-run]]

| p | q | p prime? | q prime? | What happens |
|---|---|---|---|---|
| 2 | 26 | yes | no, 2 divides it | next p |
| 3 | 25 | yes | no, 5 divides it | next p |
| 4 | 24 | no, 2 divides it | not tested | continue |
| 5 | 23 | yes | yes | outer break |

The program prints `5 23`.

**What is the time complexity?** If the answer is `P`, we run at most `P` rounds, and each round costs at most about √n for the `q` test. With `P ≤ 523` and √n ≤ 1000, that is at most about 5 × 10^5 steps, and usually far fewer.

**What is the space complexity?** O(1): just `n`, `p`, `q`, `d` and 2 flags.

**Interesting observations.**

- The answer `p` is tiny compared with `n`. Primes are common enough that a pair turns up almost at once.
- `p = 2` works only for `n = 4`, because for any bigger even `n`, `q = n − 2` is even and bigger than 2.

**Common mistakes.**

- No `break` for the outer loop, so many pairs are printed.
- Flags set only once, before the outer loop, so a single failure sticks for ever.
- `d * d < x`, so squares like 9, 25 and 49 pass as prime.
- Going up to `n / 2` with `<` instead of `<=`, which misses `2 2` for 4 and `3 3` for 6.
- Starting `p` at 1, which is not prime.

> **Note:** For a search that should print 1 line, a test where many answers exist is the best trap for a missing `break`. Here, 1000 has 28 prime pairs.

**Related problems.** `prime-check-flag` is the prime test on its own. `next-prime-after` puts 1 prime test inside a search; here there are 2, plus a `continue`.

**Interview follow-up.** How would you count all the prime pairs for `n` instead of printing the first? Remove the outer `break`, keep a counter, and add 1 for every pair with both flags true. For 1000 the count is 28.

**Reset both flags for each `p`, `continue` when `p` is not prime, and give the outer loop its own `break`, because the breaks inside the prime tests leave only those loops.**
