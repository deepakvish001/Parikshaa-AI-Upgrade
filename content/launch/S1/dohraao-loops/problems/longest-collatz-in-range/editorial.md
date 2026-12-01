## Problem

**For every number `x` from `a` to `b` (1 ≤ a ≤ b ≤ 10^5, b − a ≤ 2000), play the hailstone game: halve an even number, turn an odd number into 3 × x + 1, until it is 1. Print the number with the most steps and its step count. On a tie, print the smaller number.**

```text
Input:  5 10
Output: 9 19
```

The `while-loop` chapter counted the steps of one number. Here we do it for a whole range and keep the best. So this is a `while` loop inside a `for` loop, plus a "best so far" with a tie rule. The new risk is the step counter: it belongs to one number, not to the whole range.

## Understand The Problem

**Input.** 2 numbers `a` and `b`, already read in the starter.

- Are both ends included? **Yes.** The range `5 10` has 6 numbers: 5, 6, 7, 8, 9 and 10.
- How many steps does 1 take? **0.** It is already 1, so the `while` loop never runs.
- Can a number climb above `b` on the way? **Yes, by far.** 27 climbs to 9232. Below 10^5, the highest point is 1570824736, close to 2^31 − 1. We keep `v` in 64 bits to be safe.
- How much work is it? At most 2001 numbers, each with at most 350 steps. That is under 10^6 steps, fast in every language.

**Output.** One line: the winning number, a space, and its step count.

> **Note:** The tie rule decides the comparison. The outer loop goes up, so the first number to reach the best count is the smaller one. Keep it with a strict `>`, and later numbers with the same count cannot take its place.

## Coming Up With The Solution

The club would try the numbers one by one. For each number they would play the game on a sheet, count the steps, and compare with the best so far. Then they would throw the sheet away and start a fresh one for the next number. In code, the "fresh sheet" is setting `v = x` and `steps = 0` inside the outer loop.

**Example 1:** `5 10` → `9 19`

Why this example? It is the first sample. The steps are 5, 8, 16, 3, 19 and 6. The best changes 4 times: to 5, 6, 7 and then 9. It shows the "best so far" moving up and staying when a number is worse.

**Example 2:** `12 15` → `14 17`

Why this example? It is the second sample. 14 and 15 both take 17 steps. With `>` the 14 stays. With `>=` the 15 takes over, and the answer turns into `15 17`.

**Example 3:** `1 1` → `1 0`

Why this example? It is the smallest input. The range has 1 number, and it takes 0 steps. `best_s` must start below 0, at -1, or the number 1 could never become the best. A loop written as `range(a, b)` would not run at all here.

**Example 4:** `26 27` → `27 111`

Why this example? 26 takes 10 steps, 27 takes 111. If `steps` is not reset, the counter goes on from 10 and 27 shows 121. The winner is right by luck, but its count is wrong.

| x | path (short) | steps | best after this x |
|---|---|---|---|
| 5 | 5, 16, 8, 4, 2, 1 | 5 | 5, 5 |
| 6 | 6, 3, 10, 5, ... | 8 | 6, 8 |
| 7 | 7, 22, 11, 34, ... | 16 | 7, 16 |
| 8 | 8, 4, 2, 1 | 3 | 7, 16 |
| 9 | 9, 28, 14, 7, ... | 19 | 9, 19 |
| 10 | 10, 5, 16, ... | 6 | 9, 19 |

**Observations.**

- The path of 6 runs into 5, and the path of 9 runs into 7. Paths join and then go the same way to 1.
- A bigger number does not mean more steps: 8 takes only 3.
- Since every step is counted with `steps++` in the `while`, the count does not include the start number.

### Brute force

For every number, write its whole path in a list, ending with 1. Its steps are the length of the list minus 1. Put all the (steps, number) pairs in a list, and sort them so that most steps come first and, on a tie, the smaller number first.

```text
pairs ← empty list
FOR x FROM a TO b:
    path ← [x]
    WHILE last of path ≠ 1:
        add the next hailstone number to path
    add (length of path - 1, x) to pairs
sort pairs: most steps first, then the smaller x
PRINT the x and the steps of the first pair
```

It is correct, but it keeps lists, which come later in the course. We use it only to check the real code.

### Optimal

```text
best_x ← a
best_s ← -1
FOR x FROM a TO b:
    v ← x                 (64-bit, a fresh copy)
    steps ← 0             (a fresh counter)
    WHILE v ≠ 1:
        IF v is even: v ← v / 2
        ELSE: v ← 3 × v + 1
        steps ← steps + 1
    IF steps > best_s:
        best_x ← x
        best_s ← steps
PRINT best_x, best_s
```

**A wrong turn: `int steps = 0;` above the `for` loop.** It compiles, and the first number is right. From the second number on, each count also carries all the earlier counts. The counts only grow, so the last number nearly always wins. The first sample prints `10 57`.

> **Note:** A variable that counts "for this one item" is declared and set to 0 inside the loop over the items. This is the same rule as the total of one test case in the `T` cases chapter.

## Writing The Solution

Check these before you submit:

- Does the outer loop include `b` (`x <= b`, or `range(a, b + 1)` in Python)?
- Are `v = x` and `steps = 0` both inside the outer loop?
- Is `v` 64-bit (`long long`, `long`)?
- Is the update `steps > best_s`, not `>=`?
- Does `best_s` start at -1, so that `1 1` prints `1 0`?
- Do the samples print `9 19` and `14 17`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:hailstone-dry-run]]

| x | steps | steps > best_s? | best_x, best_s |
|---|---|---|---|
| 5 | 5 | yes (5 > -1) | 5, 5 |
| 7 | 16 | yes (16 > 8) | 7, 16 |
| 8 | 3 | no | 7, 16 |
| 9 | 19 | yes (19 > 16) | 9, 19 |

**What is the time complexity?** O((b − a + 1) × S), where S is the longest step count in the range. With at most 2001 numbers and S at most 350, that is under 7 × 10^5 steps. The space is O(1): `v`, `steps`, `best_x` and `best_s`.

**Interesting observations.**

- Nobody has proved that every number reaches 1. It has been checked for huge numbers, far beyond our range, and the tests stay well inside.
- 77031 has the longest path below 10^5, with 350 steps.
- In the range `100 110`, 3 numbers tie at 113 steps: 108, 109 and 110. The tie rule picks 108.

**Common mistakes.**

- A step counter declared above the outer loop.
- `>=` in the update, which hands ties to the larger number.
- Stopping the outer loop at `b - 1`.
- Running the game on `x` itself instead of a copy `v`. In C, C++ and Java, changing the loop variable inside the body breaks the `for` loop.

> **Note:** If your code changes a number inside an inner loop, work on a copy. The outer loop still needs the original to move to the next number.

**Related problems.** `collatz-steps` counts the steps of a single number, which is our inner loop. `biggest-and-where` keeps a best value and where it came from. `halve-to-one` is another loop that runs until a number becomes 1.

**Interview follow-up.** What if the range were 1 to 10^6 with no limit on its width? Then simulating every number is slow. You can store the steps of numbers you have already solved, and stop a path as soon as it drops below the start, adding the stored count. That needs a list, which you will meet soon.

**For every number: a fresh copy `v = x`, a fresh `steps = 0`, a 64-bit `v`, and a strict `>` so ties stay with the smaller number.**
