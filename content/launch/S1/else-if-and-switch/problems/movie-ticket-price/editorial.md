## Problem

**An age `age` (1 to 100), a day `d` (1 = Monday to 7 = Sunday) and a show hour `h` (9 to 23). Print the ticket price at Chitra Talkies, using the price rules in their order and then the late-show discount.**

```text
Input:  65 7 22
Output: 90
```

This problem has 2 separate decisions. The first one picks a base price from 4 groups, and exactly 1 group fits each person: that is an else-if ladder. The second one is the late-show discount, which applies to everyone. It is not a fifth rung. It is a plain `if` that comes **after** the ladder. Mixing up these 2 shapes is the main trap.

## Understand The Problem

**Input.** One line with 3 whole numbers `age d h`. The starter has already read them into `int` variables.

- Which ages are children? Those **under** 12, so 1 to 11. A 12-year-old is not a child here.
- Which ages are seniors? 60 **or more**, so 60 to 100. A 60-year-old is a senior.
- Which days are the weekend? Only 6 (Saturday) and 7 (Sunday).
- Which shows are late? Those that start at hour 22 **or later**, so 22 and 23.

**Output.** One whole number: the price in rupees.

**Process.** Find the base price with the ladder: child 100, senior 120, other people 200 on a weekend and 150 on a weekday. Then, if `h >= 22`, take 30 off.

> **Note:** Read every limit word slowly: "under 12" is `age < 12`, and "60 or more" is `age >= 60`. A wrong sign at a band edge changes the price for exactly 1 age, and only a test at that age finds it.

## Coming Up With The Solution

Let us price some tickets by hand, the way Mahesh does at the counter.

**Example 1:** `65 7 22` → `90`

Why this example? It is the first sample. 65 is not under 12, but it is 60 or more, so the base is 120. It is a Sunday, but the senior rung already fired, so the weekend price does not matter. The show starts at 22, so 120 - 30 = 90.

**Example 2:** `30 2 15` → `150`

Why this example? It is the second sample. 30 is in neither the child band nor the senior band, and Tuesday is a weekday, so the base is 150. The show is at 15, so there is no discount.

**Example 3:** `8 6 22` → `70`

Why this example? A child on a Saturday night. The child rung must come before the weekend rung, so the base is 100, not 200. The discount applies to children too: 100 - 30 = 70.

**Example 4:** `60 3 21` → `120`

Why this example? 60 sits exactly on the senior edge. With `age > 60` the code calls this person an adult and prints 150. The show at 21 is not late, because only 22 and 23 are.

**Observations.**

- The 4 groups never overlap once the ladder is in order: the child rung takes ages 1 to 11, the senior rung takes 60 to 100, and only ages 12 to 59 reach the weekend question.
- The last 2 groups differ only by the day, so a ternary picks between them in 1 line: `(d == 6 || d == 7) ? 200 : 150`.
- The discount does not depend on the group at all, so it must sit outside the ladder.

### Brute force

Do it with no ladder. Make a separate true/false fact for every group, so exactly 1 group fact is true, and add up the prices:

```text
READ age, d, h
child   ← age < 12
senior  ← age >= 60 AND NOT child
adult   ← NOT child AND NOT senior
weekend ← d is 6 or 7
price ← 100*child + 120*senior + 200*(adult AND weekend) + 150*(adult AND NOT weekend)
IF h >= 22: price ← price - 30
PRINT price
```

Here true counts as 1 and false as 0, so 3 of the 4 terms are 0. This works, and it is a good check, but every fact has to repeat the "not the groups above" part by hand. That is exactly the work a ladder does for us for free.

### Optimal

```text
READ age, d, h
IF age < 12:        price ← 100
ELSE IF age >= 60:  price ← 120
ELSE:               price ← (d is 6 or 7) ? 200 : 150
IF h >= 22:         price ← price - 30
PRINT price
```

The senior rung may assume the person is not a child. The final `else` may assume the person is neither a child nor a senior. The discount is a new, separate `if`, so it runs for every group.

**A wrong turn: the weekend rung first.** The weekend price is the biggest number, so some code asks about the day first. Then every child and every senior pays 200 on Saturday and Sunday. The sample `65 7 22` prints 170 instead of 90.

**Another wrong turn: the discount inside the adult branch.** If the `h >= 22` check is written inside the final `else`, only adults get it. The sample `65 7 22` then prints 120.

**A third wrong turn: `age > 60`.** It reads like "over 60", but the rule is "60 or more". A 60-year-old then pays 150 instead of 120.

> **Note:** A ladder picks 1 thing. A rule that applies to everyone, like a discount, a tax or a rounding step, goes after the ladder as its own `if`.

## Writing The Solution

Check these before you submit:

- Is the child rung `age < 12`, with `<` and 12?
- Is the senior rung `age >= 60`, with `>=`?
- Do the child and senior rungs come before any question about the day?
- Is the weekend test `d == 6 || d == 7`, with `||`?
- Is the late-show `if` outside the ladder, after its closing brace?
- Is it `h >= 22`, and does it take off exactly 30?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `65 7 22`.

[[visual:ticket-dry-run]]

| Step | age | d | h | price |
|---|---|---|---|---|
| read | 65 | 7 | 22 | – |
| base | 65 | 7 | 22 | 120 |
| late | 65 | 7 | 22 | 90 |

Then 90 is printed. The child rung was false, the senior rung was true, and the ladder stopped there. The day 7 was never looked at. After the ladder, the separate `if` saw `h` = 22 and took 30 off.

**What is the time complexity?** O(1): at most 4 comparisons in the ladder and 1 for the discount, for any person. The brute force is O(1) too.

**What is the space complexity?** O(1): 3 numbers and the price.

**Interesting observations.**

- There are only 100 × 7 × 15 = 10500 possible inputs. A program could test them all against the brute force in a blink, and that is a strong way to check a ladder.
- The cheapest ticket is 100 - 30 = 70, for a child at a late show. The dearest is 200, for an adult at a weekend show before 22.
- The ternary works well here because it picks between just 2 plain values. For 3 or more choices, a ladder reads better.

**Common mistakes.**

- Asking about the weekend before the child and senior rungs.
- Putting the discount inside 1 branch, so some groups miss it.
- `age > 60` instead of `age >= 60`.
- `age <= 12` instead of `age < 12`.
- `h > 22`, which gives no discount to the 22 show.

> **Note:** For a ladder on age bands, test both sides of every edge: 11 and 12, 59 and 60. Add 1 late and 1 early show, and 1 weekday and 1 weekend day for an adult.

**Related problems.** `quadratic-roots-kind` is a ladder on the sign of 1 number, where the middle case needs its own rung. `next-date` uses a `switch` with grouped cases, which is the other way to pick among exact values like the days of the week.

**Interview follow-up.** What if the cinema adds a rule "students with an ID pay 130 on weekdays"? Add an input flag, and ask yourself where the new rung goes. It must come after the child and senior rungs, if those are cheaper, and before the plain weekday price. Every new rule is a question about order.

**Let the ladder pick 1 base price, with the narrow groups first, and put rules that apply to everyone after it as separate `if` blocks.**
