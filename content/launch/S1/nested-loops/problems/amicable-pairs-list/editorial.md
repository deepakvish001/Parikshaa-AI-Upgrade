## Problem

**Tokens go from 1 to `n` (1 ≤ n ≤ 20000). Print every pair `a < b ≤ n` where the proper divisors of `a` add up to `b` and those of `b` add up to `a`, one pair per line. If there is none, print `NONE`.**

```text
Input:  1500
Output: 220 284
        1184 1210
```

These numbers are known as amicable pairs. To find them, the outer loop walks over every `a`. Inside it, an inner loop adds up the divisors of `a`. When the sum `b` looks hopeful, a second inner loop adds up the divisors of `b`. So there are 2 inner loops inside one outer loop.

## Understand The Problem

**Input.** One whole number `n`, already read for you.

Take 220. Its proper divisors are every divisor smaller than 220:

- 1, 2, 4, 5, 10, 11, 20, 22, 44, 55 and 110. Their sum is 284.
- The proper divisors of 284 are 1, 2, 4, 71 and 142. Their sum is 220.

So 220 and 284 point at each other. That is a friendly pair.

- Can `a` and `b` be the same? **No.** The proper divisors of 6 are 1, 2 and 3, and they add up to 6. That makes 6 a perfect number, not a pair, because a pair needs 2 different tokens.
- What if `b` is bigger than `n`? Then token `b` does not exist, so it is not a pair. For `n = 250`, 220 is there but 284 is not.
- Does 1 have proper divisors? No. Its sum is 0, so it never starts a pair. That is why the loop over `a` can start at 2.

**Output.** One line `a b` per pair, smaller number first, pairs in increasing `a`. If no line was printed, print `NONE`.

> **Note:** Each pair is found 2 times if you are not careful: once from 220 (sum 284) and once from 284 (sum 220). Accepting only `a < b` keeps the first time and drops the second.

## Coming Up With The Solution

The work for one number is the divisor sum. Trying every `d` from 1 to `a − 1` is slow. The lesson's square-root trick is faster: divisors come in pairs. If `d` divides `a`, so does `a / d`. One of the 2 is at most √a. So we try only `d` with `d × d ≤ a`, and each hit gives 2 divisors at once.

For 220: `d = 2` gives 2 and 110, `d = 4` gives 4 and 55, `d = 5` gives 5 and 44, `d = 10` gives 10 and 22, `d = 11` gives 11 and 20. Add 1, and the sum is 284. The loop stops at `d = 14`, because `15 × 15 = 225` is more than 220.

**Example 1:** `1500` → `220 284` and `1184 1210`

Why this example? It is the first sample. It has 2 pairs, so you see that the program keeps going after the first pair, and the order is by `a`.

**Example 2:** `250` → `NONE`

Why this example? It is the second sample. 220 is a token and its sum is 284, but 284 is past `n`. A program that forgets `b <= n` prints `220 284` here.

**Example 3:** `500` → `220 284`

Why this example? The numbers 6, 28 and 496 are perfect, and all 3 are at most 500. A program with `a <= b` prints `6 6`, `28 28` and `496 496` as extra lines.

**Example 4:** `36` → `NONE`

Why this example? 36 is a square, so `d = 6` gives the divisor 6 only once. Adding it 2 times would give the sum 61 instead of 55. Here it does not create a fake pair, but it is the classic slip in the divisor loop.

| a | Proper divisor sum b | Tested? | Divisor sum of b | Pair? |
|---|---|---|---|---|
| 6 | 6 | no, b = a | - | no |
| 12 | 16 | yes | 15 | no |
| 220 | 284 | yes | 220 | yes |
| 284 | 220 | no, b < a | - | already found |

**Observations.**

- Most `a` are not even tested, because their sum is smaller than `a`. Only abundant numbers like 12, 18 and 20 give `b > a`.
- The partner check runs only for those, so the second inner loop costs little.
- Up to 20000 there are exactly 8 pairs, the last one being 17296 18416.

### Brute force

Build all the divisor sums at once in a list. For each `d` from 1 to `n / 2`, add `d` to the sum of every multiple `2d`, `3d`, and so on. Then for each `a`, read `b` from the list and check that the sum of `b` is `a`.

```text
READ n
s ← a list of n + 1 zeros
FOR d FROM 1 TO n / 2:
    FOR m FROM 2d TO n STEP d:
        s[m] ← s[m] + d
FOR a FROM 1 TO n:
    b ← s[a]
    IF a < b AND b ≤ n AND s[b] = a THEN PRINT a, b
IF nothing was printed THEN PRINT NONE
```

It is a good check, because it finds divisors from the other side: each `d` visits its multiples, with no square root and no `a / d`. But it needs a list of `n + 1` numbers, which belongs to the arrays chapter.

### Optimal

```text
READ n
found ← 0
FOR a FROM 2 TO n:
    sa ← 1
    FOR d FROM 2 WHILE d × d ≤ a:
        IF a MOD d = 0 THEN
            sa ← sa + d
            IF d ≠ a / d THEN sa ← sa + a / d
    b ← sa
    IF a < b AND b ≤ n THEN
        sb ← the same divisor sum for b
        IF sb = a THEN PRINT a, b and found ← found + 1
IF found = 0 THEN PRINT NONE
```

Both `sa` and `sb` start at 1 again for every number, inside the outer loop. A sum left over from the last `a` would be wrong.

**A wrong turn: `a <= b`.** It looks harmless, since `a = b` seems rare. But every perfect number passes: 6 has sum 6, and 6 has sum 6 again. The output gets lines like `6 6` and `28 28`.

**Another wrong turn: forgetting `b <= n`.** The partner test still works when `b` is big, so the code finds 220 and 284 even for `n = 250`. The pair is real, but token 284 is not in the club.

> **Note:** The guard `d != a / d` matters only for squares. For 36, `d = 6` and `36 / 6 = 6` are the same divisor. Without the guard it is added 2 times.

## Writing The Solution

Check these before you submit:

- Does `a` go from 2 to `n`, with `<=`?
- Is `sa` set to 1 inside the outer loop, for each new `a`?
- Does the divisor loop use `d * d <= a`, with `<=`?
- Is the second divisor `a / d` added only when it is not equal to `d`?
- Is the test `a < b && b <= n`, with a strict `<` on the left?
- Is `NONE` printed only when no pair was printed?
- Do `1500`, `250` and `500` print 2 pairs, `NONE` and `220 284`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `1500`.

[[visual:amicable-dry-run]]

| a | b | a < b ≤ n? | sb | What happens |
|---|---|---|---|---|
| 12 | 16 | yes | 15 | 15 is not 12, go on |
| 220 | 284 | yes | 220 | print 220 284 |
| 284 | 220 | no | - | skip |
| 1184 | 1210 | yes | 1184 | print 1184 1210 |
| 1210 | 1184 | no | - | skip |

Only 2 lines are printed, so `NONE` is not printed.

**What is the time complexity?** The outer loop runs about `n` times, and each divisor sum costs about √a steps. That is O(n √n): for `n = 20000`, about 20000 × 141, close to 3 × 10^6 steps. The partner sums add a little more.

**What is the space complexity?** O(1): just `n`, `a`, `b`, `d`, the 2 sums and a counter.

**Interesting observations.**

- Friendly pairs are rare. Below 20000 there are only 8, and in one of them, 12285 14595, both numbers are odd.
- A number can never be in 2 pairs, because its divisor sum is one fixed number.

**Common mistakes.**

- `a <= b`, so perfect numbers are printed as pairs.
- No check `b <= n`, so a pair with a missing token is printed.
- Adding `a / d` when it equals `d`, which breaks the sums of squares.
- Starting the sum at 0 and the loop at `d = 2`, which forgets the divisor 1.
- Printing `NONE` inside the loop, once for every `a` that fails.

> **Note:** When an answer can be "nothing", count what you print and decide about `NONE` after the loop. A flag or a counter is the clean way.

**Related problems.** `perfect-number-check` finds one divisor sum and compares it with the number. `count-divisors-fast` uses the same `d * d <= n` loop to count divisors.

**Interview follow-up.** How would you speed this up for `n = 10^6`? Store every divisor sum in a list first, the way the brute does, so each partner check becomes one lookup. That costs O(n log n) time and O(n) memory.

**Find each divisor sum with a `d * d <= a` loop, test the partner only when `a < b <= n`, and print `NONE` only if no pair was printed.**
