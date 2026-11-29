## Problem

**Nandita's maths club wants every perfect number from 1 to `n` (1 ≤ n ≤ 50000). A number is perfect when it equals the sum of its divisors other than itself. Print them on one line with spaces, or `NONE`. An outer loop goes over the numbers, and an inner loop adds up divisors in pairs.**

```text
Input:  30
Output: 6 28
```

In the for-loop chapter you checked whether 1 number is perfect. Now that check becomes the body of a bigger loop, and the inner loop must be fast, because it runs once for every number up to `n`.

## Understand The Problem

**Input.** 1 whole number `n`, already read for you.

- Is 1 perfect? **No.** The only divisor of 1 is 1 itself, so the sum of its other divisors is 0. That is why the outer loop starts at 2.
- Which divisors count? All of them except `x` itself. For 28 they are 1, 2, 4, 7 and 14, and they add up to 28.
- How many perfect numbers are there up to 50000? Only 4: 6, 28, 496 and 8128. The next one is far away, at 33550336.
- How should the line look? The numbers in increasing order, 1 space between them. If there are none, the word `NONE`.

**Output.** 1 line.

> **Note:** Because the answers are so rare, a wrong program can often print `NONE` and still look "reasonable". Check that `30` really gives `6 28` before you trust it.

## Coming Up With The Solution

Divisors come in pairs. If `d` divides `x`, then so does `x / d`, and one of the 2 is at most √x. So we only need to try `d` while `d × d ≤ x`, and add both partners each time.

**Example 1:** `30` → `6 28`

Why this example? It is the first sample, with 2 perfect numbers. For 28, `d = 2` gives the pair 2 and 14, and `d = 4` gives the pair 4 and 7. Together with 1, the sum is 1 + 2 + 14 + 4 + 7 = 28.

**Example 2:** `5` → `NONE`

Why this example? It is the second sample. No number up to 5 is perfect, so the program must print `NONE` and not an empty line.

**Example 3:** `36` → `6 28`

Why this example? 36 is a square. Its divisor 6 pairs with 36 / 6 = 6, the same number, so it must be added only once. The right sum is 1 + 2 + 18 + 3 + 12 + 4 + 9 + 6 = 55.

**Example 4:** `50000` → `6 28 496 8128`

Why this example? It is the biggest input, so it checks the speed. It also catches a program that adds `x` itself: such a program finds no perfect number at all.

| x | Divisor pairs found | Sum without x | Perfect? |
|---|---|---|---|
| 6 | 1; 2 and 3 | 6 | yes |
| 12 | 1; 2 and 6; 3 and 4 | 16 | no |
| 16 | 1; 2 and 8; 4 once | 15 | no |
| 28 | 1; 2 and 14; 4 and 7 | 28 | yes |

**Observations.**

- 1 always divides `x`, but its partner is `x` itself, which must not be added. So we start the total at 1 and the loop at `d = 2`.
- For a square, the middle divisor is its own partner. Adding it 2 times makes the sum too big.
- The total belongs to the current `x`, so it is reset for every `x`, inside the outer loop.

### Brute force

Try every `d` from 1 to `x − 1` and add the ones that divide `x`.

```text
READ n
FOR x FROM 2 TO n:
    total ← 0
    FOR d FROM 1 TO x − 1:
        IF x MOD d = 0 THEN total ← total + d
    IF total = x THEN print x
IF nothing was printed THEN PRINT "NONE"
```

This is the most direct way, and it is easy to trust. But the inner loop runs about `x` times, so in total about `n × n / 2` times. For `n = 50000` that is about 1.25 × 10^9 steps, far too slow.

### Optimal

Use the pairs.

```text
READ n
count ← 0
FOR x FROM 2 TO n:
    total ← 1                              (reset for every x; 1 always divides)
    FOR d FROM 2 WHILE d × d ≤ x:
        IF x MOD d = 0 THEN
            total ← total + d
            IF d ≠ x / d THEN total ← total + x / d
    IF total = x THEN
        IF count > 0 THEN print " "
        print x;  count ← count + 1
IF count = 0 THEN print "NONE"
end the line
```

Now the inner loop runs about √x times, so the whole work is about 7.5 × 10^6 steps for `n = 50000`.

**A wrong turn: starting `d` at 1.** It looks natural to try every divisor from 1. But with pairs, `d = 1` brings its partner `x / 1 = x`, and `x` must not be added. Then the total is always more than `x`, and the program prints `NONE` for every input.

**A trap that hides: the square root added 2 times.** If you forget the check `d ≠ x / d`, then 16 gets the sum 1 + 2 + 8 + 4 + 4 = 19 instead of 15. In this range that mistake happens never to change the printed list, because no square is close enough to being perfect. But the sums are wrong, and the same code would fail in a problem that prints the sums. Write the check anyway.

> **Note:** A space before every number except the first gives `6 28` with no space at the start. A `count` of printed numbers tells you both when to print the space and when to print `NONE`.

## Writing The Solution

Check these before you submit:

- Does the outer loop start at 2?
- Is `total = 1` inside the outer loop, before the inner loop?
- Does the inner loop start at `d = 2` and use `d * d <= x`?
- Do you add `x / d` only when it is not equal to `d`?
- Is there a space between numbers, but not before the first?
- Do `30`, `5` and `36` print `6 28`, `NONE` and `6 28`?

Without lists, the program prints each perfect number as soon as it finds it. The Java code collects the line in a `StringBuilder` and prints it once.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `30`.

[[visual:perfect-numbers-dry-run]]

| x | total | total = x? | Printed so far |
|---|---|---|---|
| 2 to 5 | less than x | no | nothing |
| 6 | 6 | yes | 6 |
| 7 to 27 | not equal to x | no | 6 |
| 28 | 28 | yes | 6 28 |
| 29, 30 | 1 and 42 | no | 6 28 |

The program prints `6 28`.

**What is the time complexity?** The outer loop runs about `n` times, and the inner loop about √x times. So the total is about `n √n`, which is O(n √n). For `n = 50000` that is about 7.5 × 10^6 steps. The brute force is O(n²).

**What is the space complexity?** O(1): `n`, `x`, `d`, the total and the count.

**Interesting observations.**

- All 4 perfect numbers here are even, and each is a power of 2 times a prime: 6 = 2 × 3, 28 = 4 × 7, 496 = 16 × 31, 8128 = 64 × 127.
- Nobody knows if an odd perfect number exists. None has ever been found.

**Common mistakes.**

- Adding `x` itself, often by starting `d` at 1 with pairs.
- The total set once before the outer loop, so it keeps growing.
- Starting the outer loop at 1, which prints 1 as perfect.
- Printing nothing instead of `NONE` when `n` is less than 6.

> **Note:** When a mistake cannot change the final output in a given range, tests cannot catch it. Check the inner sum on its own for a few numbers, like 12, 16 and 28, to be sure it is right.

**Related problems.** `perfect-number-check` tests a single number. `count-divisors-fast` uses the same divisor pairs to count instead of add. `primes-count-trial` has the same outer-and-inner shape with a `break`.

**Interview follow-up.** How would you print the "abundant" numbers instead, whose divisor sum is bigger than the number? Change `total == x` to `total > x`. Now the square root check matters: without it, 16 would wrongly look abundant, because 19 is more than 16.

**Reset the total to 1 for every `x`, add divisors in pairs while `d * d <= x`, count a square root once, and never add `x` itself.**
