## Problem

**A number of people `p` (0 to 20) and a total weight `w` in kg (0 to 2000). Print `OK` if `p` is at most 8 and `w` is at most 680. Otherwise print `OVERLOAD`.**

```text
Input:  8 680
Output: OK
```

The whole program is one `if` with one `&&`. The lesson here is not the syntax. It is reading the rule exactly: "both limits" decides the operator, and "at most" decides the sign. Each of those 2 words, read wrongly, gives a different wrong answer, and a lift that breaks the rules is a real danger.

## Understand The Problem

**Input.** One line with 2 whole numbers `p w`. The starter has already read them into `int` variables.

Let us ask the questions before writing code:

- Is exactly 8 people allowed? Yes. "At most 8" means 8 is the largest number that is fine.
- Is exactly 680 kg allowed? Yes, for the same reason.
- If only 1 limit is broken, does the lift stop? Yes. The lift may move only if **both** limits are kept.
- Can `p` be 0? Yes. An empty lift can still carry boxes, so `0 700` is an `OVERLOAD`.

**Output.** One word: `OK` or `OVERLOAD`, in capital letters.

**Process.** Check the people limit, check the weight limit, and join the 2 checks.

> **Note:** "At most `x`" means `<= x`. "Less than `x`" means `< x`. "More than `x`" means `> x`. "At least `x`" means `>= x`. Learn these 4 phrases by heart, because every limit problem uses one of them.

## Coming Up With The Solution

Let us make a decision table. There are 2 limits, and each one is either kept or broken, so there are 4 rows.

| People kept? | Weight kept? | Example | Output |
|---|---|---|---|
| yes | yes | `8 680` | `OK` |
| yes | no | `5 700` | `OVERLOAD` |
| no | yes | `9 100` | `OVERLOAD` |
| no | no | `12 900` | `OVERLOAD` |

Only 1 row out of 4 says `OK`. That is the shape of `&&`: true only when both parts are true.

**Example 1:** `8 680` → `OK`

Why this example? It is the first sample, and both numbers sit exactly on their limits. Code that uses `<` instead of `<=` stops this lift, even though the board allows it.

**Example 2:** `5 700` → `OVERLOAD`

Why this example? It is the second sample. The people limit is fine, but the weight is 20 kg too much. Code that joins the limits with `||` lets this lift go, because 1 kept limit is enough for `||`.

**Example 3:** `9 100` → `OVERLOAD`

Why this example? 9 small children weigh very little, but 9 is still more than 8. Code that checks only the weight forgets the people limit and says `OK`.

**Example 4:** `0 680` → `OK`

Why this example? It tests the weight edge with no people at all. It also shows that 0 is a normal value here, not a special case.

**Observations.**

- The answer is `OK` only in 1 of the 4 cases, so it is the case to describe with a condition. Everything else is the `else`.
- The 2 limits do not depend on each other. The order in which we check them does not change the answer.
- Each limit has its own edge: 8 for people and 680 for weight. Both edges need a test on each side.

### Brute force

Look for a reason to stop the lift, 1 limit at a time:

```text
READ p, w
IF p > 8: PRINT "OVERLOAD"
ELSE IF w > 680: PRINT "OVERLOAD"
ELSE: PRINT "OK"
```

This is how a careful liftman thinks: "Too many people? Stop. Too heavy? Stop. Nothing wrong? Go." It is correct. It just says `OVERLOAD` in 2 places. It is also a good check of De Morgan's law: "not (too many or too heavy)" is the same as "few enough and light enough".

### Optimal

Say the `OK` case directly, with 1 condition:

```text
READ p, w
people_ok ← p <= 8
weight_ok ← w <= 680
IF people_ok AND weight_ok:
    ans ← "OK"
ELSE:
    ans ← "OVERLOAD"
PRINT ans
```

Naming the 2 checks `people_ok` and `weight_ok` is not needed, but it makes the code read like the board in the lift. It also lets you print each one while you debug.

**A wrong turn: `||` instead of `&&`.** Writing `p <= 8 || w <= 680` reads almost like the board. But `||` is true when **at least one** part is true. So `5 700` passes, because 5 people is fine, and the lift moves 20 kg too heavy. In a lift, that is the dangerous mistake.

> **Note:** Before you choose `&&` or `||`, say the rule out loud with "both" or "at least one". "The lift goes if both limits are kept" is `&&`. "The lift stops if at least one limit is broken" is `||`. These 2 sentences are the same rule, seen from 2 sides.

**Another wrong turn: `<` instead of `<=`.** Writing `p < 8 && w < 680` stops a lift with exactly 8 people. The society would get a complaint every morning, when 8 neighbours try to go down together.

## Writing The Solution

Check these before you submit:

- Do you use `&&`, so that both limits must hold?
- Do you use `<=` for both limits, since "at most" includes the edge?
- Is the people limit 8 and the weight limit 680, not swapped?
- Does the `else` print `OVERLOAD` for every other case?
- Do you print the word in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `8 680`.

[[visual:lift-dry-run]]

| Step | p | w | people_ok | weight_ok | ans |
|---|---|---|---|---|---|
| read | 8 | 680 | – | – | – |
| people | 8 | 680 | true | – | – |
| weight | 8 | 680 | true | true | – |
| check | 8 | 680 | true | true | OK |

Both checks are true, so `&&` is true and `OK` is printed. Now change 1 number by 1: `9 680` and `8 681` must both print `OVERLOAD`. These 2 tests prove that each edge is at the right place.

**What is the time complexity?** O(1): 2 comparisons, whatever the numbers. The brute force also does at most 2 comparisons.

**What is the space complexity?** O(1): 2 numbers and 2 `bool` values.

**Interesting observations.**

- Short-circuit helps a little: if `p <= 8` is false, `&&` does not even look at `w`.
- Real lifts often have only a weight limit. The people limit on the board is the weight limit divided by an average weight of about 85 kg per person.
- The same `&&` of 2 limits appears in many places: a bag that must be under a weight and a size, or a loan that needs an age and an income.

**Common mistakes.**

- Using `||`, which lets one kept limit hide a broken one.
- Using `<`, which treats the edge as broken.
- Checking only 1 of the 2 limits.
- Swapping the numbers, as in `p <= 680`.
- Printing `Ok` or `OVER LOAD`.

> **Note:** For a rule with 2 limits, test 4 kinds of input: both kept, only the first broken, only the second broken, and both broken. Then add 1 test exactly on each edge. These 6 tests catch every mistake in the list above.

**Related problems.** `ac-mode-by-temp` asks the same `<` versus `<=` question for the edges of 3 bands. `shipping-charge-zone` mixes a limit with a `switch` on a zone letter.

**Interview follow-up.** The display should now say why the lift stopped: `TOO MANY` when `p > 8`, `TOO HEAVY` when `w > 680`, and `BOTH` when both limits are broken. How would you order the checks? Check `BOTH` first, with `&&`, because it is the narrowest case. Then the 2 single cases, then `OK`.

**Say the rule with "both" or "at least one" to pick `&&` or `||`, turn "at most" into `<=`, and test each limit on its edge and 1 step past it.**
