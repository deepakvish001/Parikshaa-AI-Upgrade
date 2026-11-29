## Problem

**3 pole lengths `a`, `b`, `c` (each from 1 to 2·10^9). Print `YES` if `a + b > c`, `a + c > b` and `b + c > a` are all true, otherwise print `NO`.**

```text
Input:  3 4 5
Output: YES
```

This is the first problem of the chapter where one answer needs **3 conditions at once**. In the last chapter you would have written 3 nested `if`s. Now one `&&` chain says the same thing in one line. There is also a quiet trap in the numbers: a sum of 2 lengths does not fit in `int`.

## Understand The Problem

**Input.** One line with 3 whole numbers. The starter has already read them into `long long` (C, C++) or `long` (Java) variables.

- Does the order of the poles matter? **No.** The longest pole can be `a`, `b` or `c`. That is why we check all 3 pairs.
- What if 2 poles add up to exactly the third? Like `2 3 5`. The 2 short poles just reach the ends of the long one. The frame lies flat on a line. The rule says "longer than", so the answer is `NO`.
- Can a sum pass the `int` limit? **Yes.** Each length fits in `int`, but 2·10^9 + 2·10^9 = 4·10^9, and `int` stops at 2147483647.
- Are all 3 poles equal allowed? **Yes.** `7 7 7` is a fine triangle.

**Output.** One word on one line: `YES` or `NO`.

**Process.** Work out each pair sum, compare it with the third pole, and say `YES` only if every comparison is true.

> **Note:** "All of these must hold" is the sign for `&&`. If even one check is false, `&&` gives false. Read the rule out loud: "this **and** this **and** this". Each "and" becomes `&&`.

## Coming Up With The Solution

Let us try some frames by hand.

**Example 1:** `3 4 5` → `YES`

Why this example? It is the first sample. 3 + 4 = 7 > 5, 3 + 5 = 8 > 4, 4 + 5 = 9 > 3. All 3 checks are true, so the whole `&&` is true.

**Example 2:** `2 3 7` → `NO`

Why this example? It is the second sample. 2 + 3 = 5, and 5 is not more than 7. The other 2 checks are true, but one false check is enough to make `&&` false. With short-circuit, C++ and Java stop right there and never look at the other checks.

**Example 3:** `10 1 2` → `NO`

Why this example? Here the long pole comes first. `a + b > c` is 11 > 2, true. But `b + c > a` is 3 > 10, false. A program that checks only `a + b > c` says `YES` here. That is why we need all 3 checks, not just one.

**Example 4:** `2000000000 2000000000 1` → `YES`

Why this example? It is a real triangle, very tall and thin. But in `int`, 2·10^9 + 2·10^9 is too big. It wraps around to -294967296, which is not more than 1. An `int` program prints `NO`. In 64 bits the sum is 4000000000 and the answer is `YES`.

**Observations.**

- There are exactly 3 pairs: (a, b), (a, c) and (b, c). Each pair is compared with the pole left out.
- The comparison is `>`, never `>=`. Equal means flat.
- Only the check against the longest pole can fail. The other 2 are always true, because a long pole plus anything beats a short one.

### Brute force

Put the 3 lengths in order first. Then only the longest pole matters:

```text
READ a, b, c
SORT them into s0 <= s1 <= s2
IF s0 + s1 > s2:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

This is correct, and it uses the last observation. But sorting is a tool you meet later, and it is more work than the problem needs. It also hides the rule. A reader sees one check and must think about why it is enough.

### Optimal

Write the rule exactly as the statement says it:

```text
READ a, b, c          (64-bit)
ok ← (a + b > c) AND (a + c > b) AND (b + c > a)
IF ok:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

On `3 4 5`, ok is true and we print `YES`. On `2 3 7`, the first check is already false, so ok is false and we print `NO`.

**A wrong turn: `int` sums.** In Java, if `a`, `b` and `c` are `int`, then `a + b` is also worked out as an `int`. The result does not get bigger just because you compare it with something. For `2000000000 2000000000 1` the sum wraps to a negative number and the program prints `NO`. The fix is to keep the lengths in `long`, so every sum is done in 64 bits. In C++ the same code with `int` is even worse: the overflow is undefined behaviour, and the program may do anything.

> **Note:** The type of `a + b` comes from the types of `a` and `b`, not from where the result goes. If the inputs can be up to 2·10^9 and you add 2 of them, store the inputs in `long long` / `long` from the start.

**Another wrong turn: `>=`.** `a + b >= c` lets `1 2 3` through. The poles lie flat, but the program says `YES`. Both samples pass with `>=`, because neither is flat. Only a test with an exact sum catches it.

## Writing The Solution

Check these before you submit:

- Are the lengths `long long` (C, C++) or `long` (Java)? In C, is the format `%lld`?
- Are there 3 checks, one for each pair?
- Is every check `>`, not `>=`?
- Are the 3 checks joined with `&&`, not `||`?
- Do you print `YES` and `NO` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `3 4 5`.

[[visual:triangle-dry-run]]

| Step | a | b | c | ab | ac | bc | ok |
|---|---|---|---|---|---|---|---|
| read | 3 | 4 | 5 | – | – | – | – |
| sums | 3 | 4 | 5 | 7 | 8 | 9 | – |
| check | 3 | 4 | 5 | 7 | 8 | 9 | true |

Then `YES` is printed.

**What is the time complexity?** O(1). 3 additions and at most 3 comparisons. The brute force is O(1) too, since sorting 3 numbers is a fixed amount of work.

**What is the space complexity?** O(1): 3 lengths, 3 sums and one flag.

**Interesting observations.**

- In JavaScript, `Number` is exact up to 2^53 − 1, so a sum of 4·10^9 is safe there. In Python, whole numbers never overflow.
- If you know `c` is the longest pole, one check is enough. The statement does not promise that, so we check all 3.
- Short-circuit saves work: in `2 3 7` the first check is false, and the other 2 are never computed.

**Common mistakes.**

- `int` lengths, so a big sum wraps to a negative number.
- Only 1 check, `a + b > c`, as if `c` were always the longest.
- `>=` instead of `>`, so a flat frame counts as a triangle.
- `||` instead of `&&`, so 1 true check is enough to print `YES`.

> **Note:** For a rule with many parts, test one input where each part is the only false one. Here that means a case where only `a + b > c` fails, one where only `a + c > b` fails, and one where only `b + c > a` fails.

**Related problems.** `leap-year-rule` mixes `&&` and `||` and needs brackets. `scholarship-eligible` has 2 ways to pass, each with its own `&&` part.

**Interview follow-up.** How would you also print what kind of triangle it is: all sides equal, 2 equal, or none equal? You would first check that it is a triangle, then compare the sides with `==` and `&&` inside the `YES` branch. With the next chapter's `else if`, it becomes a neat chain.

**All 3 pair checks, joined with `&&`, in 64-bit numbers.**
