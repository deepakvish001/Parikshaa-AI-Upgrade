## Problem

**The mill has `a` grams of sugar (0 ≤ a ≤ 10^18) and each packet holds `k` grams (1 ≤ k ≤ 10^9). Print `YES` if the sugar fills whole packets with nothing left over, else print `NO`.**

```text
Input:  125 25
Output: YES
```

This is the first problem where the program must **choose** between 2 outputs. Until now, every program printed the same kind of thing for every input. Here the output is a word, and which word depends on the input. That is exactly the job of `if` and `else`.

## Understand The Problem

**Input.** One line with 2 whole numbers, `a` and `k`. The starter has already read them.

- How big can `a` be? Up to 10^18. That is far above the `int` limit of about 2.1 × 10^9, so `a` lives in `long long` (C, C++) or `long` (Java). In JavaScript it is a `BigInt`.
- Can `a` be 0? **Yes.** 0 grams fill 0 packets and leave 0 grams, so the answer is `YES`.
- Can `a` be smaller than `k`? **Yes**, for example `7 9`. Then no packet is full, 7 grams are loose, and the answer is `NO`.
- Can `k` be 0? **No.** `k` is at least 1, so `a % k` is always safe.

**Output.** One word: `YES` or `NO`, in capital letters.

**Process.** Fill packets of `k` grams until less than `k` grams remain. If what remains is 0, print `YES`. Otherwise print `NO`.

> **Note:** "`k` divides `a`" means the same as "the leftover of `a / k` is 0". The `%` operator gives that leftover directly: `a % k`.

## Coming Up With The Solution

Let us try some inputs by hand.

**Example 1:** `125 25` → `YES`

Why this example? It is the first sample. 5 packets of 25 grams use exactly 125 grams. The leftover `125 % 25` is 0.

**Example 2:** `130 25` → `NO`

Why this example? It is the second sample. 5 packets use 125 grams, and 5 grams stay loose. `130 % 25` is 5, not 0. Just 5 extra grams change the answer.

**Example 3:** `0 7` → `YES`

Why this example? `a` can be 0. `0 % 7` is 0, so the rule gives `YES` without any special code. It is good to see that the rule already covers this case.

**Example 4:** `3000000000 3` → `YES`

Why this example? `a` is bigger than the `int` limit. 3 × 1000000000 = 3000000000, so the answer is `YES`. A program that keeps `a` in `int` fails on this input before it even reaches the `if`.

**Observations.**

- The answer depends on one yes-or-no question: is `a % k` equal to 0?
- That question is a **condition**: `a % k == 0`. It is either true or false.
- When the condition is true, we print `YES`. When it is false, we print `NO`. Exactly one of the 2 happens. That is the `if`/`else` shape from the lesson.

### Brute force

Count the full packets, put them back on the scale, and compare with the total:

```text
READ a, k
packets ← a / k          (whole-number division)
used    ← packets × k
IF used == a:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

For `130 25`: packets is 5, used is 125, and 125 is not 130, so `NO`. It is correct, and it is a good checker. It just takes 2 steps where 1 is enough. Also note that `packets × k` is never bigger than `a`, so it is safe in 64 bits.

### Optimal

```text
READ a, k
left ← a % k
IF left == 0:
    answer ← "YES"
ELSE:
    answer ← "NO"
PRINT answer
```

On the first sample: left is `125 % 25` = 0, the condition is true, the answer is `YES`. On the second: left is 5, the condition is false, the `else` block runs, and the answer is `NO`.

**A wrong turn.** Some people write `k % a == 0`. The 2 numbers look alike, so the order slips. But `k % a` asks a different question: "does `a` divide `k`?" For `125 25` it computes `25 % 125` = 25 and prints `NO`. For `4 12` it says `YES`, but 4 grams cannot fill a 12-gram packet. And for `a` = 0 it divides by 0 and the program crashes.

**Another wrong turn.** The words in the wrong branches: `if (a % k == 0)` prints `NO`. The condition is perfect, but the output is the opposite every time. Read your branches aloud: "if nothing is left, then YES".

> **Note:** In a condition, use `==` to compare. A single `=` is assignment. In C++ and Java, `a % k = 0` does not even compile, which is lucky. In other places a wrong `=` can compile and quietly break your logic.

**A type wrong turn.** In Java, `int a = in.nextInt()` crashes on `3000000000`, because the number does not fit in `int`. In C, `%d` into an `int` gives a broken value and a wrong answer. Always look at the bounds before you pick the type.

## Writing The Solution

Check these before you submit:

- Is `a` in `long long` / `long` / `BigInt`?
- Is the order `a % k`, not `k % a`?
- Do I compare with `==`, not `=`?
- Is `YES` in the branch where the leftover is 0?
- Are the words in capital letters, with nothing else on the line?

[[code-tabs]]

In C++ and Java, the reference stores the word in a `string` / `String` variable first, and prints it once at the end. You can also print inside each branch. Both are correct.

## Testing / Reflection

Let us dry-run the code on the sample `125 25`.

[[visual:divisible-dry-run]]

| Step | a | k | left | answer |
|---|---|---|---|---|
| read | 125 | 25 | – | – |
| left | 125 | 25 | 0 | – |
| check | 125 | 25 | 0 | YES |

Then `YES` is printed. On `130 25`, left would be 5, the condition would be false, and the `else` block would set the answer to `NO`.

**What is the time complexity?** O(1). One `%`, one comparison and one print, for any size of `a`. The brute force is also O(1), with one more multiply.

**What is the space complexity?** O(1): a few number boxes.

**Interesting observations.**

- Every `k` divides 0. So `0 k` is always `YES`.
- `k` = 1 divides every `a`. So `a 1` is always `YES`.
- If `a` is smaller than `k` and not 0, the leftover is `a` itself, so the answer is `NO`.

**Common mistakes.**

- `k % a` instead of `a % k`.
- `YES` and `NO` swapped between the branches.
- `int` for `a`, which breaks above about 2.1 × 10^9.
- Printing `Yes` or `yes`. The judge compares words exactly.

> **Note:** Test both sides of a condition. One input where it is true (`125 25`), and one where it is false (`130 25`). A program that passes only one of them has a bug in a branch.

**Related problems.** `absolute-without-abs` also uses a plain `if` with one condition, to fix a negative number. `bus-fare-child` uses an `if` to pick between 2 prices.

**Interview follow-up.** How would you check if a number is even? It is the same idea with `k` = 2: `if (a % 2 == 0)`. And how would you check if a number ends in 0? Use `k` = 10.

**To check "does `k` divide `a`", test one condition: `a % k == 0`.**
